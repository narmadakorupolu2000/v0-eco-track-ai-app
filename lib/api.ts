const API_URL = process.env.NEXT_PUBLIC_API_URL

if (!API_URL) {
  console.warn("[v0] NEXT_PUBLIC_API_URL is not configured")
}

export function apiUrl(path: string) {
  if (!API_URL) return path
  return `${API_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`
}

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = typeof window !== "undefined" ? window.sessionStorage.getItem("eco_track_access_token") : null
  const response = await fetch(apiUrl(path), {
    ...options,
    headers: {
      ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || `Request failed with status ${response.status}`)
  }

  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}

export async function login(email: string, password: string) {
  const body = new URLSearchParams({ email, password })
  const response = await fetch(apiUrl("/api/auth/token"), {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  })

  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || `Login failed with status ${response.status}`)
  }

  const data = (await response.json()) as { access_token?: string; token?: string }
  const token = data.access_token ?? data.token
  if (!token) throw new Error("The backend did not return an access token")
  window.sessionStorage.setItem("eco_track_access_token", token)
  return data
}

export async function register(input: { email: string; username: string; full_name: string; password: string }) {
  return apiFetch("/api/auth/register", { method: "POST", body: JSON.stringify(input) })
}

export function logout() {
  if (typeof window !== "undefined") {
    window.sessionStorage.removeItem("eco_track_access_token")
    window.location.assign("/login")
  }
}

export async function getDashboard() {
  return apiFetch<{
    user: { name: string; email: string; points: number; level: string; streak: number }
    stats: { carbonSaved: number; itemsClassified: number; weeklyGoal: number; weeklyProgress: number }
    recentActivity?: Array<{ activity: string; time: string; points: number }>
  }>("/api/user/dashboard")
}

export async function getTracking() {
  return apiFetch<{
    carbonData: { totalFootprint: number; monthlyGoal: number; weeklyFootprint: number; categories: Record<string, number> }
    activities: Array<{ id: string | number; type: string; activity: string; impact: number; date: string; points: number }>
  }>("/api/tracking/history")
}
