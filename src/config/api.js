const DEFAULT_API_BASE_URL = "https://japanese-master-chef-server.vercel.app";

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL
).replace(/\/+$/, "");

export async function fetchJson(path, { signal } = {}) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const response = await fetch(`${API_BASE_URL}${normalizedPath}`, { signal });

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    try {
      const errorBody = await response.json();
      if (errorBody?.error) {
        message = errorBody.error;
      }
    } catch {
      // Ignore non-JSON error responses
    }
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return response.json();
}
