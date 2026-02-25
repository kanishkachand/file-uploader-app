import type { UploadFile } from "../types/file";

const FileItem = ({
  file,
  onCancel,
  onRetry,
}: {
  file: UploadFile;
  onCancel: (id: string) => void;
  onRetry: (id: string) => void;
}) => {
  const statusConfig = {
    success: {
      text: "Upload Successful",
      textColor: "text-green-600",
      bgColor: "bg-green-50 border-green-200",
    },
    cancelled: {
      text: "Upload Cancelled",
      textColor: "text-orange-600",
      bgColor: "bg-orange-50 border-orange-200",
    },
    error: {
      text: "Upload Failed",
      textColor: "text-red-600",
      bgColor: "bg-red-50 border-red-200",
    },
    uploading: {
      text: "Uploading",
      textColor: "text-gray-500",
      bgColor: "bg-white border-gray-200",
    },
  };

  const config = statusConfig[file.status];
  return (
    <div className={`border rounded-lg p-3 ${config.bgColor}`}>
      <div className="flex justify-between items-center">
        <span className="font-medium text-sm">{file.file.name}</span>

        <div className="flex gap-3">
          {file.status === "uploading" && (
            <button
              onClick={() => onCancel(file.id)}
              className="text-xs text-red-500"
            >
              Cancel
            </button>
          )}

          {(file.status === "error" || file.status === "cancelled") && (
            <button
              onClick={() => onRetry(file.id)}
              className="text-xs text-blue-600"
            >
              Retry
            </button>
          )}
        </div>
      </div>

      <div className="h-2 bg-gray-200 rounded mt-2">
        <div
          className="h-2 bg-blue-500 rounded transition-all"
          style={{ width: `${file.progress}%` }}
        />
      </div>

      <div className="text-xs text-gray-500 mt-1">
        {file.uploadedChunks} / {file.totalChunks} chunks uploaded
      </div>

      {file.status && (
        <p className={`text-xs mt-1 ${config.textColor}`}>{config.text}</p>
      )}
    </div>
  );
};

export default FileItem;
