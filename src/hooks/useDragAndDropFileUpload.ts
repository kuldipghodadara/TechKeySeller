"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";

interface UseDragAndDropFileUploadOptions {
  accept?: (file: File) => boolean;
  acceptErrorMessage?: (file: File) => string;
}

const defaultAccept = (file: File) => file.type === "application/pdf";
const defaultAcceptErrorMessage = (file: File) =>
  `⚠ Invalid PDF: "${file.name}" is not a valid PDF document.`;

export function useDragAndDropFileUpload(options: UseDragAndDropFileUploadOptions = {}) {
  const accept = options.accept ?? defaultAccept;
  const acceptErrorMessage = options.acceptErrorMessage ?? defaultAcceptErrorMessage;

  const [files, setFiles] = useState<File[]>([]);
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const addFiles = (newFiles: File[]) => {
    const validFiles = newFiles.filter((file) => {
      const isValid = accept(file);
      if (!isValid) {
        toast.warning(acceptErrorMessage(file));
      }
      return isValid;
    });

    if (validFiles.length === 0) return;

    setFiles((prev) => {
      const uniqueFiles = [...prev];
      validFiles.forEach((vf) => {
        if (!uniqueFiles.some((uf) => uf.name === vf.name)) {
          uniqueFiles.push(vf);
        }
      });
      return uniqueFiles;
    });
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const clearFiles = () => setFiles([]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      addFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      addFiles(Array.from(e.target.files));
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const openFileDialog = () => fileInputRef.current?.click();

  return {
    files,
    setFiles,
    isDragActive,
    fileInputRef,
    addFiles,
    removeFile,
    clearFiles,
    handleDrag,
    handleDrop,
    handleFileInput,
    openFileDialog,
  };
}
