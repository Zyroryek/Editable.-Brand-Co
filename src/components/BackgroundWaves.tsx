import React from "react";

export const BackgroundWaves: React.FC = () => {
  return (
    <div className="background-wrapper select-none pointer-events-none overflow-hidden fixed inset-0 z-0 bg-bg transition-colors duration-300">
      {/* Subtle modern soft lighting in Microsoft Azure blue */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[350px] bg-accent/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[500px] h-[350px] bg-sky-500/5 rounded-full blur-[160px] pointer-events-none" />
    </div>
  );
};



