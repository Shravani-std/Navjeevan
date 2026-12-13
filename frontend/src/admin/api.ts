const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL || "";
const TOKEN_KEY = "nd_admin_token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t: string) => localStorage.setItem(TOKEN_KEY, t);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

// Turns "/uploads/abc.jpg" into a full URL pointing at the backend
export const assetUrl = (path?: string) =>
  !path ? "" : /^https?:\/\//.test(path) ? path : `${API_BASE_URL}${path}`;

type Options = { method?: string; body?: unknown };

export async function api<T = unknown>(
  path: string,
  { method = "GET", body }: Options = {}
): Promise<T> {
  const headers: Record<string, string> = {};
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let payload: BodyInit | undefined;
  if (body instanceof FormData) {
    payload = body; // browser sets the multipart header itself
  } else if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }

  const res = await fetch(`${API_BASE_URL}${path}`, { method, headers, body: payload });
  const data = await res.json().catch(() => ({}));

  if (res.status === 401 && path !== "/api/auth/login") {
    clearToken();
    window.location.hash = "#/admin/login";
  }
  if (!res.ok) throw new Error((data as { error?: string }).error || "Request failed");
  return data as T;
}
