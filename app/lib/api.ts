const GATEWAY_URL = process.env.NEXT_PUBLIC_GATEWAY_URL || "http://localhost:8080"

export async function apiRequest(
  path: string,
  options: RequestInit = {}
): Promise<Response> {
  const { token, logout } = typeof window !== "undefined"
    ? (window as any).__niuAuth || { token: null, logout: () => {} }
    : { token: null, logout: () => {} }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  }

  if (options.headers) {
    const extraHeaders = options.headers as Record<string, string>
    Object.assign(headers, extraHeaders)
  }

  if (token) {
    headers["Authorization"] = `Bearer ${token}`
  }

  const res = await fetch(`${GATEWAY_URL}${path}`, {
    ...options,
    headers,
  })

  if (res.status === 401) {
    logout()
    window.location.href = "/login"
  }

  return res
}

export const api = {
  get: (path: string, token?: string) =>
    apiRequest(path, {
      method: "GET",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }),

  post: (path: string, body: unknown, token?: string) =>
    apiRequest(path, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: JSON.stringify(body),
    }),

  patch: (path: string, body: unknown, token?: string) =>
    apiRequest(path, {
      method: "PATCH",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: JSON.stringify(body),
    }),

  delete: (path: string, token?: string) =>
    apiRequest(path, {
      method: "DELETE",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }),
}