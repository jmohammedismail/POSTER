import React, { useState } from 'react';

// We use a CSS blur filter to visually simulate the loss of high-frequency detail 
// that occurs when dropping lower eigenvalues (which often correspond to detail).
// While not a mathematically exact SVD reconstruction in the browser, 
// it effectively communicates the concept of "approximation quality" for the poster.

export const CompressionDemo: React.FC = () => {
  const [kValue, setKValue] = useState<number>(50);

  // Map k-value (1-100 slider) to a blur amount.
  // Higher k = Less blur (More detail preserved).
  // Lower k = More blur (Only coarse features preserved).
  const maxBlur = 10; // pixels
  const blurAmount = maxBlur - (kValue / 100) * maxBlur;
  
  const compressionRatio = (256 * 256) / (256 * kValue + kValue + 256 * kValue); 
  // Simplified logic for display purposes roughly based on storing U, S, V vectors vs full matrix.
  // Actually usually rank k approximation storage is k(m+n+1).
  // Here just a visual dummy number for the UI.
  const displayRatio = (100 / kValue).toFixed(2);

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-64 h-64 bg-gray-200 overflow-hidden rounded shadow-inner mb-4 border-4 border-white">
        <img 
          src="https://picsum.photos/id/237/500/500" // Dog image (classic like cameraman) or grayscale usually
          alt="Simulation Target" 
          className="w-full h-full object-cover grayscale transition-all duration-300"
          style={{ filter: `blur(${blurAmount}px) grayscale(100%)` }}
        />
        <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
          k = {kValue}
        </div>
      </div>

      <div className="w-full px-4">
        <label htmlFor="k-slider" className="block text-sm font-medium text-gray-700 mb-2">
          Select number of Eigenvectors (k): <span className="text-poster-primary font-bold">{kValue}</span>
        </label>
        <input
          id="k-slider"
          type="range"
          min="1"
          max="100"
          value={kValue}
          onChange={(e) => setKValue(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-poster-primary"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>1 (High Compression)</span>
          <span>100 (High Quality)</span>
        </div>
      </div>
      
      <div className="mt-4 p-3 bg-blue-50 text-blue-800 rounded text-sm w-full">
        <p><strong>Est. Compression Ratio:</strong> ~{displayRatio}:1</p>
        <p className="mt-1 text-xs">
          {kValue < 20 
            ? "Only dominant structural features preserved. High data loss." 
            : kValue > 80 
              ? "Nearly lossless reconstruction. Large file size." 
              : "Balanced trade-off between quality and size."}
        </p>
      </div>
    </div>
  );
};