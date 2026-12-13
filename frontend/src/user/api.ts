import { API_BASE_URL } from "../data/config";

const TOKEN_KEY = "nd_user_token";

export const getUserToken = () => localStorage.getItem(TOKEN_KEY);
export const setUserToken = (t: string) => localStorage.setItem(TOKEN_KEY, t);
export const clearUserToken = () => localStorage.removeItem(TOKEN_KEY);

type Options = { method?: string; body?: unknown };

export async function userApi<T = unknown>(
  path: string,
  { method = "GET", body }: Options = {}
): Promise<T> {
  const headers: Record<string, string> = {};
  const token = getUserToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let payload: BodyInit | undefined;
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }

  const res = await fetch(`${API_BASE_URL}${path}`, { method, headers, body: payload });
  const data = await res.json().catch(() => ({}));

  const isAuthCall = path === "/api/user/login" || path === "/api/user/register";
  if (res.status === 401 && !isAuthCall) {
    clearUserToken();
    window.dispatchEvent(new Event("nd-user-unauthorized"));
  }
  if (!res.ok) throw new Error((data as { error?: string }).error || "Something went wrong");
  return data as T;
}
