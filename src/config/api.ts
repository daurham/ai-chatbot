// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'https://ai.daurham.com/api/ai/stream/',
  API_KEY: process.env.REACT_APP_API_KEY || '1111'
} as const;
