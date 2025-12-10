import React from 'react';

export const MathBlock: React.FC<{ label: string; formula: React.ReactNode }> = ({ label, formula }) => {
  return (
    <div className="my-4 p-3 bg-gray-50 rounded border border-gray-200 text-center">
      <p className="text-sm text-gray-500 mb-1 font-semibold uppercase tracking-wider">{label}</p>
      <div className="text-xl font-serif math-font text-poster-text">
        {formula}
      </div>
    </div>
  );
};