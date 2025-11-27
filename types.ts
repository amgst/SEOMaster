import React from 'react';

export interface SeoTool {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  path: string;
  category: 'content' | 'technical' | 'research';
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  plan: 'free' | 'pro';
}

export interface MetaTagsResult {
  title: string;
  description: string;
  keywords: string[];
}

export interface KeywordResult {
  keyword: string;
  difficulty: 'Low' | 'Medium' | 'High';
  volume: string;
  intent: string;
}

export interface AnalysisResult {
  score: number;
  issues: string[];
  suggestions: string[];
}