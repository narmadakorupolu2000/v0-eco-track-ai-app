const API_URL = process.env.NEXT_PUBLIC_API_URL

if (!API_URL) {
  console.warn("[v0] NEXT_PUBLIC_API_URL is not configured")
}

export function apiUrl(path: string) {
  if (!API_URL) return path
  return `${API_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`
}

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(apiUrl(path), {
    ...options,
    credentials: "include",
    headers: {
      ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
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

export async function logout() {
  try {
    await apiFetch("/auth/logout", { method: "POST" })
  } finally {
    window.location.assign("/login")
  }
}

export async function getDashboard() {
  return apiFetch<{
    user: { name: string; email: string; points: number; level: string; streak: number }
    stats: { carbonSaved: number; itemsClassified: number; weeklyGoal: number; weeklyProgress: number }
    recentActivity?: Array<{ activity: string; time: string; points: number }>
  }>("/dashboard")
}

export async function getTracking() {
  return apiFetch<{
    carbonData: { totalFootprint: number; monthlyGoal: number; weeklyFootprint: number; categories: Record<string, number> }
    activities: Array<{ id: string | number; type: string; activity: string; impact: number; date: string; points: number }>
  }>("/tracking")
}
