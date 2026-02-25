import UploadWarning from "./UploadWarning";
import FileItem from "./FileItem";
import type { UploadFile } from "../types/file";

const UploadList = ({
  files,
  retryableCount,
  onRetryAll,
  onRetryFile,
  onCancel,
}: {
  files: UploadFile[];
  retryableCount: number;
  onRetryAll: () => void;
  onRetryFile: (id: string) => void;
  onCancel: (id: string) => void;
}) => {
  return (
    <div className="mt-4">
      <UploadWarning count={retryableCount} onRetry={onRetryAll} />

      <div className="space-y-2">
        {files.map((file) => (
          <FileItem
            key={file.id}
            file={file}
            onRetry={onRetryFile}
            onCancel={onCancel}
          />
        ))}
      </div>
    </div>
  );
};

export default UploadList;
