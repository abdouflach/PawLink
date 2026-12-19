// Central place for backend URLs.
// Set VITE_API_URL in your hosting provider (e.g. Vercel), for example:
//   VITE_API_URL=https://your-backend.onrender.com/api
const rawApiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// Remove any trailing slash so we can safely append paths.
export const API_URL = rawApiUrl.replace(/\/+$/, "");

// Backend origin without "/api" - used for uploaded files such as /uploads/photo.jpg
export const SERVER_URL = API_URL.replace(/\/api$/, "");
