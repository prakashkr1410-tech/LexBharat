/**
 * API base URL for the Kanoon Saathi backend (MongoDB is accessed only via this API).
 * Set EXPO_PUBLIC_API_URL in .env at project root, e.g. http://192.168.1.5:3000 for a physical device.
 */
export const API_BASE_URL =
  typeof process !== 'undefined' && process.env?.EXPO_PUBLIC_API_URL
    ? process.env.EXPO_PUBLIC_API_URL.replace(/\/$/, '')
    : 'http://localhost:3000';
