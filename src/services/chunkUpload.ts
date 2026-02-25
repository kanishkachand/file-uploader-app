// services/chunkUpload.ts
import { CHUNK_SIZE } from "../constants/upload.ts";

const FILE_FAILURE_RATE = 0.25; // 25% of files fail

export const uploadWithChunks = async (
  file: File,
  signal: AbortSignal,
  onChunkUpdate: (uploaded: number, total: number) => void,
) => {
  const totalChunks = Math.ceil(file.size / CHUNK_SIZE);
  const shouldFail = Math.random() < FILE_FAILURE_RATE;
  const failAtChunk = shouldFail ? Math.floor(Math.random() * totalChunks) : -1;

  for (let i = 0; i < totalChunks; i++) {
    if (signal.aborted) throw new Error("Upload cancelled");

    await new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        if (i === failAtChunk) {
          reject(new Error("Network error"));
        } else {
          onChunkUpdate(i + 1, totalChunks);
          resolve();
        }
      }, 400);
    });
  }
};
