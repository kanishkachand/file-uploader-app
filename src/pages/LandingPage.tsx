import React from "react";

type Props = {
  onStartUpload: () => void;
};

const LandingPage: React.FC<Props> = ({ onStartUpload }) => {
  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1487014679447-9f8336841d58')",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-white/70 to-white/60 backdrop-blur-sm" />
      <div className="relative flex flex-col min-h-screen">
        <header className="border-b border-white/40 bg-white/50 backdrop-blur">
          <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="font-semibold text-lg text-slate-800">
              FileUploader
            </h1>

            <button
              onClick={onStartUpload}
              className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
            >
              Open Uploader
            </button>
          </div>
        </header>

        <section className="flex-1 flex items-center">
          <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                Upload large files
                <span className="text-blue-600"> effortlessly</span>
              </h2>

              <p className="mt-5 text-slate-600 text-lg">
                A modern uploader with chunked uploads, retry support, progress
                tracking, and cancellation — designed for reliability.
              </p>

              <button
                onClick={onStartUpload}
                className="mt-8 px-7 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-xl transition"
              >
                Start Uploading
              </button>
            </div>

            <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/40 p-8">
              <ul className="space-y-4 text-slate-700">
                <li className="flex items-center gap-2">
                  <span className="text-blue-600 font-semibold">✓</span> Chunked
                  uploads for large files
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600 font-semibold">✓</span>{" "}
                  Real-time progress tracking
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600 font-semibold">✓</span> Retry
                  failed uploads
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600 font-semibold">✓</span> Cancel
                  anytime
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default LandingPage;
