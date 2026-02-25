export type UploadStatus = "uploading" | "success" | "error" | "cancelled";

export interface UploadFile {
  id: string;
  file: File;
  progress: number;
  status: UploadStatus;
  uploadedChunks: number;
  totalChunks: number;
  error?: string;
  controller?: AbortController;
}
