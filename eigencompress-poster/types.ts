import React from 'react';

export interface PosterSectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface SimulationState {
  kValue: number;
  imageLoaded: boolean;
}