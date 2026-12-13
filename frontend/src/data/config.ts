export const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL || "";

// Turns "/uploads/abc.jpg" into a full URL on the backend
export const assetUrl = (path?: string) =>
  !path ? "" : /^https?:\/\//.test(path) ? path : `${API_BASE_URL}${path}`;
