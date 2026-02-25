import { useState } from "react";
import type { UploadFile } from "../types/file";
import { uploadWithChunks } from "../services/chunkUpload";
import { CHUNK_SIZE } from "../constants/upload.ts";
import { v4 as uuid } from "uuid";
import toast from "react-hot-toast";

export const useUpload = () => {
  const [files, setFiles] = useState<UploadFile[]>([]);

  const updateFile = (id: string, updates: Partial<UploadFile>) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, ...updates } : f)),
    );
  };

  const startUpload = async (upload: UploadFile) => {
    try {
      await uploadWithChunks(
        upload.file,
        upload.controller!.signal,
        (uploaded, total) => {
          const progress = (uploaded / total) * 100;

          updateFile(upload.id, {
            uploadedChunks: uploaded,
            totalChunks: total,
            progress,
          });
        },
      );

      updateFile(upload.id, {
        status: "success",
        progress: 100,
        error: undefined,
      });

      toast.success(`${upload.file.name} uploaded`);
    } catch (err: any) {
      if (err.message === "Upload cancelled") {
        updateFile(upload.id, {
          status: "cancelled",
          error: "Upload cancelled",
        });
        return;
      }

      updateFile(upload.id, {
        status: "error",
        error: err.message,
      });

      toast.error(`${upload.file.name} failed`);
    }
  };
  const addFiles = (selected: File[]) => {
    const newFiles = selected.map((file) => {
      const totalChunks =
        file.size > CHUNK_SIZE ? Math.ceil(file.size / CHUNK_SIZE) : 1;

      return {
        id: uuid(),
        file,
        progress: 0,
        status: "uploading" as const,
        uploadedChunks: 0,
        totalChunks,
        controller: new AbortController(),
      };
    });

    setFiles((prev) => [...newFiles, ...prev]);
    newFiles.forEach(startUpload);
  };

  const cancelUpload = (id: string) => {
    setFiles((prev) =>
      prev.map((file) => {
        if (file.id === id && file.controller) {
          file.controller.abort();
        }
        return file;
      }),
    );
  };

  const retryFailed = () => {
    const failed = files.filter(
      (f) => f.status === "error" || f.status === "cancelled",
    );

    failed.forEach((file) => {
      const controller = new AbortController();

      const updatedFile = {
        ...file,
        status: "uploading" as const,
        progress: 0,
        uploadedChunks: 0,
        error: undefined,
        controller,
      };

      updateFile(file.id, updatedFile);
      startUpload(updatedFile);
    });
  };
  const retryFile = (id: string) => {
    const fileToRetry = files.find((f) => f.id === id);
    if (!fileToRetry) return;

    const controller = new AbortController();

    const updatedFile: UploadFile = {
      ...fileToRetry,
      status: "uploading",
      progress: 0,
      uploadedChunks: 0,
      error: undefined,
      controller,
    };

    updateFile(id, updatedFile);
    startUpload(updatedFile);
  };
  const retryableFiles = files.filter(
    (f) => f.status === "error" || f.status === "cancelled",
  );

  const retryableCount = retryableFiles.length;

  return {
    files,
    addFiles,
    cancelUpload,
    retryFailed,
    retryFile,
    retryableCount,
  };
};
