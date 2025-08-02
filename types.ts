import React from 'react';

export interface Question {
  id: number;
  text: string;
  options: string[];
  icon: React.ReactNode;
}

export interface Answers {
  [key: number]: string;
}

export interface Recommendation {
  menuName: string;
  reason: string;
}
