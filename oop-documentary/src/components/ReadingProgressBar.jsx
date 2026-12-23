import React from 'react';

export function ReadingProgressBar({ progress }) {
  return (
    <div
      className="reading-progress-track"
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Reading progress"
    >
      <div
        className="reading-progress-fill"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
    </div>
  );
}
