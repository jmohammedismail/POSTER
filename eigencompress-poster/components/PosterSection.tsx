import React from 'react';
import { PosterSectionProps } from '../types';

export const PosterSection: React.FC<PosterSectionProps> = ({ title, children, className = "" }) => {
  return (
    <div className={`bg-white p-6 rounded-lg shadow-md border-t-4 border-poster-primary h-full flex flex-col ${className}`}>
      <h2 className="text-2xl font-bold text-poster-primary mb-4 uppercase tracking-wide border-b pb-2 font-serif">
        {title}
      </h2>
      <div className="text-gray-700 leading-relaxed flex-grow">
        {children}
      </div>
    </div>
  );
};