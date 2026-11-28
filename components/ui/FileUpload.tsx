"use client";

import React, { useState, useRef, useCallback } from "react";
import {
  UploadCloud,
  FileText,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  X,
  ExternalLink,
  Loader2,
  RefreshCw,
  FileCheck,
} from "lucide-react";
import {
  uploadToCloudinary,
  validateFile,
  formatBytes,
  getFileExtension,
  CLOUDINARY_CONFIG,
} from "@/lib/services/cloudinary";

export interface FileUploadProps {
  value?: string;
  onChange: (url: string) => void;
  label?: string;
  description?: string;
  folder?: string;
  accept?: string;
  allowedTypes?: string[];
  allowedExtensions?: string[];
  maxSizeBytes?: number;
  disabled?: boolean;
  required?: boolean;
  resourceType?: "image" | "raw" | "auto";
  previewType?: "document" | "image" | "auto";
  className?: string;
}

export function FileUpload({
  value,
  onChange,
  label,
  description,
  folder = "nimi_kings/documents",
  accept = "image/png,image/jpeg,image/webp,application/pdf",
  allowedTypes = [
    "image/png",
    "image/jpeg",
    "image/webp",
    "application/pdf",
  ],
  allowedExtensions = [".png", ".jpg", ".jpeg", ".webp", ".pdf"],
  maxSizeBytes = 10 * 1024 * 1024, // 10MB
  disabled = false,
  required = false,
  resourceType = "auto",
  previewType = "auto",
  className = "",
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [localFileName, setLocalFileName] = useState<string | null>(null);
  const [localFileSize, setLocalFileSize] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const isConfigured = CLOUDINARY_CONFIG.isConfigured();

  const handleProcessFile = useCallback(
    async (file: File) => {
      setError(null);

      // Validate
      const validation = validateFile(file, {
        maxSizeBytes,
        allowedTypes,
        allowedExtensions,
      });

      if (!validation.valid) {
        setError(validation.error || "Invalid file.");
        return;
      }

      setLocalFileName(file.name);
      setLocalFileSize(file.size);
      setUploadProgress(0);

      try {
        const result = await uploadToCloudinary(file, {
          folder,
          resourceType,
          maxSizeBytes,
          allowedTypes,
          allowedExtensions,
          onProgress: (pct) => setUploadProgress(pct),
        });

        setUploadProgress(null);
        onChange(result.secureUrl);
      } catch (err: any) {
        setUploadProgress(null);
        setError(
          err?.message ||
            "An error occurred while uploading. Please check your network and try again."
        );
      }
    },
    [folder, resourceType, maxSizeBytes, allowedTypes, allowedExtensions, onChange]
  );

  const onDragOver = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (!disabled && uploadProgress === null) {
        setIsDragging(true);
      }
    },
    [disabled, uploadProgress]
  );

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      if (disabled || uploadProgress !== null) return;

      const files = e.dataTransfer.files;
      if (files && files.length > 0) {
        handleProcessFile(files[0]);
      }
    },
    [disabled, uploadProgress, handleProcessFile]
  );

  const onFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleProcessFile(files[0]);
    }
    // Reset input value so re-uploading the same file triggers change
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleClear = () => {
    onChange("");
    setLocalFileName(null);
    setLocalFileSize(null);
    setError(null);
  };

  const isUploading = uploadProgress !== null;
  const isImage =
    value &&
    (value.match(/\.(jpeg|jpg|gif|png|webp)($|\?)/i) ||
      previewType === "image");

  return (
    <div className={`space-y-2 ${className}`}>
      {/* Label & Description */}
      {(label || description) && (
        <div className="flex flex-col gap-0.5">
          {label && (
            <label className="text-xs font-bold text-text-primary flex items-center justify-between">
              <span>
                {label} {required && <span className="text-red-500">*</span>}
              </span>
              <span className="text-[10px] font-normal text-text-muted">
                Max {formatBytes(maxSizeBytes)}
              </span>
            </label>
          )}
          {description && (
            <p className="text-[11px] text-text-secondary leading-normal">
              {description}
            </p>
          )}
        </div>
      )}

      {/* Cloudinary Warning if not configured in environment */}
      {!isConfigured && (
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-[11px] flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-semibold block">Cloudinary Setup Needed</span>
            <p className="text-amber-700 leading-relaxed">
              Add{" "}
              <code className="font-mono bg-amber-100 px-1 py-0.5 rounded text-[10px]">
                NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
              </code>{" "}
              and{" "}
              <code className="font-mono bg-amber-100 px-1 py-0.5 rounded text-[10px]">
                NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET
              </code>{" "}
              to your{" "}
              <code className="font-mono bg-amber-100 px-1 py-0.5 rounded text-[10px]">
                frontend/.env.local
              </code>
              .
            </p>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span className="truncate">{error}</span>
          </div>
          <button
            type="button"
            onClick={() => setError(null)}
            className="p-1 text-red-500 hover:text-red-700 rounded"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        disabled={disabled || isUploading}
        onChange={onFileInputChange}
        className="hidden"
      />

      {/* State A: File Already Uploaded */}
      {value && !isUploading ? (
        <div className="p-3.5 rounded-xl border border-border-light bg-surface flex items-center justify-between gap-3 group transition-all">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-green/10 border border-green/20 flex items-center justify-center shrink-0 text-green">
              {isImage ? (
                <ImageIcon className="w-5 h-5" />
              ) : (
                <FileCheck className="w-5 h-5" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-text-primary truncate">
                  {localFileName || "Uploaded File"}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-green uppercase tracking-wider">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Ready</span>
                </span>
              </div>

              <div className="flex items-center gap-2 text-[10px] text-text-muted mt-0.5">
                {localFileSize && <span>{formatBytes(localFileSize)}</span>}
                <span className="truncate font-mono max-w-[200px] sm:max-w-[320px]">
                  {value}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={value}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white border border-border-light text-text-secondary hover:text-green hover:border-green transition-all"
              title="Open document in new tab"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {!disabled && (
              <>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 rounded-lg bg-white border border-border-light text-text-secondary hover:text-green hover:border-green transition-all"
                  title="Replace file"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-2 rounded-lg bg-white border border-border-light text-text-secondary hover:text-red-600 hover:border-red-300 transition-all"
                  title="Remove file"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        </div>
      ) : isUploading ? (
        /* State B: Actively Uploading with Progress Bar */
        <div className="p-5 rounded-xl border border-green/30 bg-green/5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-green font-bold">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Uploading to Secure Storage...</span>
            </div>
            <span className="font-mono font-bold text-green">
              {uploadProgress}%
            </span>
          </div>

          {/* Progress Track */}
          <div className="w-full h-2 rounded-full bg-green/15 overflow-hidden">
            <div
              className="h-full bg-green transition-all duration-150 ease-out rounded-full"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-text-muted">
            <span className="truncate max-w-[240px]">{localFileName}</span>
            {localFileSize && <span>{formatBytes(localFileSize)}</span>}
          </div>
        </div>
      ) : (
        /* State C: Drag and Drop Upload Dropzone */
        <div
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={() => !disabled && fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-200 ${
            isDragging
              ? "border-green bg-green/5 scale-[1.005]"
              : "border-border-light hover:border-green/50 bg-surface hover:bg-white"
          } ${disabled ? "opacity-60 cursor-not-allowed" : ""}`}
        >
          <div className="flex flex-col items-center justify-center space-y-2.5">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-colors ${
                isDragging
                  ? "bg-green text-white"
                  : "bg-green/10 text-green group-hover:bg-green group-hover:text-white"
              }`}
            >
              <UploadCloud className="w-5 h-5" />
            </div>

            <div className="space-y-0.5">
              <p className="text-xs font-bold text-text-primary">
                Click to upload or drag & drop file
              </p>
              <p className="text-[11px] text-text-secondary">
                Supports {allowedExtensions.join(", ").toUpperCase()} (up to{" "}
                {formatBytes(maxSizeBytes)})
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

