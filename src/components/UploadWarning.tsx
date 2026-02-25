const UploadWarning = ({
  count,
  onRetry,
}: {
  count: number;
  onRetry: () => void;
}) => {
  if (!count) return null;

  return (
    <div className="mb-4 flex items-center justify-between bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded">
      {count} file(s) were not uploaded (failed or cancelled). Please try again.
      <button onClick={onRetry} className="text-sm font-medium underline">
        Retry All
      </button>
    </div>
  );
};

export default UploadWarning;
