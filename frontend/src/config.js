// API Configuration
// For local development, use localhost
// For production, use the production server URL

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export { API_BASE_URL };
