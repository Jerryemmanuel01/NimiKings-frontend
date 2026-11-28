"use client";

import React, { useState, useRef, useCallback } from "react";
import Image from "next/image";
import {
  Camera,
  Trash2,
  Loader2,
  AlertCircle,
  X,
  User,
  CheckCircle2,
} from "lucide-react";
import {
  uploadToCloudinary,
  validateFile,
  formatBytes,
  CLOUDINARY_CONFIG,
} from "@/lib/services/cloudinary";

export interface AvatarUploadProps {
  value?: string;
  onChange: (url: string) => void;
  userInitials?: string;
  folder?: string;
  maxSizeBytes?: number;
  disabled?: boolean;
  className?: string;
}

export function AvatarUpload({
  value,
  onChange,
  userInitials = "NK",
  folder = "nimi_kings/avatars",
  maxSizeBytes = 5 * 1024 * 1024, // 5MB
  disabled = false,
  className = "",
}: AvatarUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const isConfigured = CLOUDINARY_CONFIG.isConfigured();

  const handleProcessFile = useCallback(
    async (file: File) => {
      setError(null);

      // Validate image
      const validation = validateFile(file, {
        maxSizeBytes,
        allowedTypes: ["image/png", "image/jpeg", "image/webp", "image/jpg"],
        allowedExtensions: [".png", ".jpg", ".jpeg", ".webp"],
      });

      if (!validation.valid) {
        setError(validation.error || "Invalid image file.");
        return;
      }

      // Create instant local preview while uploading
      const objectUrl = URL.createObjectURL(file);
      setPreviewUrl(objectUrl);
      setUploadProgress(0);

      try {
        const result = await uploadToCloudinary(file, {
          folder,
          resourceType: "image",
          maxSizeBytes,
          allowedTypes: ["image/png", "image/jpeg", "image/webp", "image/jpg"],
          allowedExtensions: [".png", ".jpg", ".jpeg", ".webp"],
          onProgress: (pct) => setUploadProgress(pct),
        });

        setUploadProgress(null);
        setPreviewUrl(null);
        URL.revokeObjectURL(objectUrl);
        onChange(result.secureUrl);
      } catch (err: any) {
        setUploadProgress(null);
        setPreviewUrl(null);
        URL.revokeObjectURL(objectUrl);
        setError(
          err?.message ||
            "Unable to upload avatar. Please check your network and try again."
        );
      }
    },
    [folder, maxSizeBytes, onChange]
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
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleRemove = () => {
    onChange("");
    setPreviewUrl(null);
    setError(null);
  };

  const isUploading = uploadProgress !== null;
  const currentImage = previewUrl || value;

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Cloudinary Warning if not configured in environment */}
      {!isConfigured && (
        <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-[11px] flex items-start gap-2">
          <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            Cloudinary not yet configured in{" "}
            <code className="font-mono bg-amber-100 px-1 py-0.5 rounded text-[10px]">
              frontend/.env.local
            </code>
            . Photo upload will activate once keys are supplied.
          </p>
        </div>
      )}

      {/* Error alert */}
      {error && (
        <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <AlertCircle className="w-3.5 h-3.5 shrink-0 text-red-600" />
            <span className="truncate">{error}</span>
          </div>
          <button
            type="button"
            onClick={() => setError(null)}
            className="p-1 text-red-500 hover:text-red-700 rounded"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Avatar Display + Upload Controls Container */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
        {/* Circular Avatar Dropzone */}
        <div
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={() => !disabled && !isUploading && fileInputRef.current?.click()}
          className={`relative w-24 h-24 rounded-full overflow-hidden shrink-0 cursor-pointer group shadow-sm transition-all duration-200 ${
            isDragging
              ? "ring-4 ring-green scale-105"
              : "ring-2 ring-gold/40 hover:ring-green"
          } ${disabled ? "opacity-60 cursor-not-allowed" : ""}`}
        >
          {currentImage ? (
            <img
              src={currentImage}
              alt="Investor Profile Avatar"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-green text-gold flex items-center justify-center font-serif-display font-bold text-2xl">
              {userInitials}
            </div>
          )}

          {/* Hover Overlay */}
          {!disabled && !isUploading && (
            <div className="absolute inset-0 bg-green/75 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-2 text-center">
              <Camera className="w-5 h-5 text-gold mb-0.5" />
              <span className="text-[10px] font-bold uppercase tracking-wider">
                Change
              </span>
            </div>
          )}

          {/* Uploading Spinner Overlay */}
          {isUploading && (
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white">
              <Loader2 className="w-6 h-6 animate-spin text-gold mb-1" />
              <span className="text-[10px] font-mono font-bold">
                {uploadProgress}%
              </span>
            </div>
          )}
        </div>

        {/* Action Controls & Instructions */}
        <div className="space-y-2 text-center sm:text-left flex-1 min-w-0">
          <div>
            <span className="text-xs font-bold text-text-primary block">
              Investor Profile Avatar
            </span>
            <p className="text-[11px] text-text-secondary leading-relaxed mt-0.5">
              Upload a clear portrait photo. Supports JPG, PNG, or WebP up to{" "}
              {formatBytes(maxSizeBytes)}.
            </p>
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-2 pt-1">
            <button
              type="button"
              disabled={disabled || isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface hover:bg-green text-text-primary hover:text-white border border-border-light text-xs font-semibold transition-all disabled:opacity-50 cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5 text-gold" />
              <span>{value ? "Change Photo" : "Upload Photo"}</span>
            </button>

            {value && !disabled && !isUploading && (
              <button
                type="button"
                onClick={handleRemove}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-red-50 text-text-secondary hover:text-red-600 border border-border-light hover:border-red-200 text-xs font-semibold transition-all cursor-pointer"
                title="Remove photo"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/jpg"
        disabled={disabled || isUploading}
        onChange={onFileInputChange}
        className="hidden"
      />
    </div>
  );
}

