/**
 * Cloudinary File & Image Upload Service
 * Provides client-side direct uploads with progress telemetry,
 * file validation, and format normalization.
 */

export interface CloudinaryUploadResult {
  url: string;
  secureUrl: string;
  publicId: string;
  format: string;
  resourceType: string;
  bytes: number;
  originalFilename: string;
  createdAt: string;
}

export interface CloudinaryUploadOptions {
  folder?: string;
  resourceType?: "image" | "raw" | "auto";
  maxSizeBytes?: number;
  allowedTypes?: string[];
  allowedExtensions?: string[];
  onProgress?: (percentage: number) => void;
}

export const CLOUDINARY_CONFIG = {
  get cloudName() {
    return process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "";
  },
  get uploadPreset() {
    return process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "";
  },
  isConfigured() {
    return Boolean(this.cloudName && this.uploadPreset);
  },
};

export function formatBytes(bytes: number, decimals = 1): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

export function getFileExtension(filename: string): string {
  const parts = filename.split(".");
  return parts.length > 1 ? `.${parts.pop()!.toLowerCase()}` : "";
}

/**
 * Validates a file against size and MIME/extension restrictions
 */
export function validateFile(
  file: File,
  options?: {
    maxSizeBytes?: number;
    allowedTypes?: string[];
    allowedExtensions?: string[];
  }
): { valid: boolean; error?: string } {
  if (!file) {
    return { valid: false, error: "No file selected." };
  }

  // 1. Check max size
  const maxSizeBytes = options?.maxSizeBytes || 10 * 1024 * 1024; // Default 10MB
  if (file.size > maxSizeBytes) {
    return {
      valid: false,
      error: `File size (${formatBytes(file.size)}) exceeds the maximum limit of ${formatBytes(maxSizeBytes)}.`,
    };
  }

  // 2. Check MIME types
  if (options?.allowedTypes && options.allowedTypes.length > 0) {
    const isMimeAllowed = options.allowedTypes.some((type) => {
      if (type.endsWith("/*")) {
        const prefix = type.slice(0, -2);
        return file.type.startsWith(prefix);
      }
      return file.type.toLowerCase() === type.toLowerCase();
    });

    // 3. Fallback check extensions if MIME is generic (e.g. application/octet-stream)
    const ext = getFileExtension(file.name);
    const isExtAllowed =
      options.allowedExtensions &&
      options.allowedExtensions.some(
        (allowedExt) => allowedExt.toLowerCase() === ext.toLowerCase()
      );

    if (!isMimeAllowed && !isExtAllowed) {
      const formattedTypes = [
        ...options.allowedTypes,
        ...(options.allowedExtensions || []),
      ].join(", ");
      return {
        valid: false,
        error: `Unsupported file type (${file.type || ext}). Permitted formats: ${formattedTypes}.`,
      };
    }
  }

  return { valid: true };
}

/**
 * Direct client-to-Cloudinary upload using XMLHttpRequest for accurate progress events
 */
export async function uploadToCloudinary(
  file: File,
  options: CloudinaryUploadOptions = {}
): Promise<CloudinaryUploadResult> {
  const cloudName = CLOUDINARY_CONFIG.cloudName;
  const uploadPreset = CLOUDINARY_CONFIG.uploadPreset;

  if (!cloudName || !uploadPreset) {
    throw new Error(
      "Cloudinary is not configured. Please set NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME and NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET in your environment variables."
    );
  }

  // Pre-validate file
  const validation = validateFile(file, options);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  const resourceType = options.resourceType || "auto";
  const uploadUrl = `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`;

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);

  if (options.folder) {
    formData.append("folder", options.folder);
  }

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && options.onProgress) {
        const percentage = Math.round((event.loaded / event.total) * 100);
        options.onProgress(percentage);
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const response = JSON.parse(xhr.responseText);
          resolve({
            url: response.url,
            secureUrl: response.secure_url,
            publicId: response.public_id,
            format: response.format,
            resourceType: response.resource_type,
            bytes: response.bytes,
            originalFilename: response.original_filename || file.name,
            createdAt: response.created_at,
          });
        } catch {
          reject(new Error("Failed to parse Cloudinary response."));
        }
      } else {
        try {
          const errorResponse = JSON.parse(xhr.responseText);
          const errorMsg =
            errorResponse?.error?.message ||
            `Upload failed with status code ${xhr.status}.`;
          reject(new Error(errorMsg));
        } catch {
          reject(
            new Error(
              `Upload failed with HTTP ${xhr.status}: ${xhr.statusText}`
            )
          );
        }
      }
    };

    xhr.onerror = () => {
      reject(
        new Error(
          "Network error occurred while uploading file to Cloudinary. Please check your internet connection."
        )
      );
    };

    xhr.ontimeout = () => {
      reject(new Error("Upload timed out. Please try again with a faster connection."));
    };

    xhr.open("POST", uploadUrl, true);
    xhr.send(formData);
  });
}

