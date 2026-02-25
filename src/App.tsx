import React, { useState } from "react";
import { Toaster } from "react-hot-toast";
import LandingPage from "./pages/LandingPage";
import UploaderPage from "./pages/UploaderPage";

const App: React.FC = () => {
  const [showUploader, setShowUploader] = useState(false);

  return (
    <>
      <Toaster position="top-right" />
      {showUploader ? (
        <UploaderPage />
      ) : (
        <LandingPage onStartUpload={() => setShowUploader(true)} />
      )}
    </>
  );
};

export default App;
