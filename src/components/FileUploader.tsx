import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { useUpload } from "../helper/useUpload";
import UploadList from "./UploadList";

const FileUploader = () => {
  const {
    files,
    addFiles,
    cancelUpload,
    retryFailed,
    retryFile,
    retryableCount,
  } = useUpload();

  // staged files
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) =>
      setSelectedFiles((prev) => [...prev, ...acceptedFiles]),
  });

  const removeSelectedFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpload = () => {
    if (selectedFiles.length === 0) return;
    addFiles(selectedFiles);
    setSelectedFiles([]);
  };

  return (
    <div className="space-y-6">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition
        ${isDragActive ? "bg-blue-50 border-blue-400" : "bg-white border-gray-300"}
        `}
      >
        <input {...getInputProps()} />

        <p className="text-lg font-medium text-gray-700">
          Drag & drop files here
        </p>
        <p className="text-sm text-gray-500 mt-1">
          or click to browse your computer
        </p>
      </div>

      {selectedFiles.length > 0 && (
        <div className="bg-gray-50 border rounded-xl p-4">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-sm font-semibold text-gray-700">
              Selected files
            </h3>

            <button
              onClick={() => setSelectedFiles([])}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              Clear all
            </button>
          </div>

          <div className="space-y-2">
            {selectedFiles.map((file, index) => (
              <div
                key={`${file.name}-${index}`}
                className="flex justify-between items-center bg-white border rounded-lg px-3 py-2"
              >
                <span className="text-sm text-gray-700 truncate">
                  {file.name}
                </span>

                <button
                  onClick={() => removeSelectedFile(index)}
                  className="text-xs text-red-500 hover:text-red-600"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={handleUpload}
            className="mt-4 w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition"
          >
            Upload {selectedFiles.length} file
            {selectedFiles.length > 1 ? "s" : ""}
          </button>
        </div>
      )}

      <UploadList
        files={files}
        retryableCount={retryableCount}
        onRetryAll={retryFailed}
        onRetryFile={retryFile}
        onCancel={cancelUpload}
      />
    </div>
  );
};

export default FileUploader;
