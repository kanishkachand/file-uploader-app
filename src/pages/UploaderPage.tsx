import React from "react";
import FileUploader from "../components/FileUploader";

const UploaderPage: React.FC = () => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center blur-md scale-105"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c')",
        }}
      />

      <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px]" />

      <div className="absolute -top-24 -left-24 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-40" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-40" />

      <div className="relative flex flex-col min-h-screen">
        <header className="bg-white/70 backdrop-blur border-b border-white/40">
          <div className="max-w-3xl mx-auto px-6 py-5">
            <h1 className="text-2xl font-semibold text-slate-800">
              File Uploader
            </h1>
          </div>
        </header>

        <main className="flex-1 flex justify-center px-4 py-10">
          <div className="w-full max-w-3xl bg-white/80 backdrop-blur-xl border border-white/40 shadow-xl rounded-2xl p-6 md:p-8">
            <FileUploader />
          </div>
        </main>
      </div>
    </div>
  );
};

export default UploaderPage;
