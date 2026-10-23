const API_URL = (
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "https://eco-track-ai.onrender.com"
).replace(/\/$/, "")

if (!process.env.NEXT_PUBLIC_BACKEND_URL && !process.env.NEXT_PUBLIC_API_URL) {
  console.warn("[v0] No public backend URL is configured; using the EcoTrack production API")
}

export function apiUrl(path: string) {
  if (!API_URL) return path
  return `${API_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`
}

async function getApiError(response: Response, fallback: string) {
  const contentType = response.headers.get("content-type") ?? ""
  const body = await response.text()

  if (contentType.includes("application/json")) {
    try {
      const payload = JSON.parse(body) as { detail?: string; message?: string; error?: string }
      return payload.detail ?? payload.message ?? payload.error ?? fallback
    } catch {
      return fallback
    }
  }

  return body.trim().startsWith("<") ? fallback : body.trim() || fallback
}

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = typeof window !== "undefined" ? window.localStorage.getItem("auth_token") : null
  const isPublicAuthRoute = path === "/api/auth/register"
  if (!token && !isPublicAuthRoute) {
    throw new Error("Login required. Please sign in before continuing.")
  }

  const response = await fetch(apiUrl(path), {
    ...options,
    headers: {
      ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem("auth_token")
      }
      throw new Error("Login required. Please sign in again.")
    }
    throw new Error(await getApiError(response, `Request failed with status ${response.status}`))
  }

  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}

export async function login(email: string, password: string) {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem("auth_token")
  }

  // FastAPI's OAuth2PasswordRequestForm reads the credential from `username`.
  // Send the email as username while retaining email for backends that accept it.
  const body = new URLSearchParams({ username: email, email, password })
  const response = await fetch(apiUrl("/api/auth/token"), {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  })

  if (!response.ok) {
    throw new Error(await getApiError(response, `Login failed with status ${response.status}`))
  }

  const data = (await response.json()) as { access_token?: string; token?: string }
  const token = data.access_token ?? data.token
  if (!token) throw new Error("The backend did not return an access token")
  window.localStorage.setItem("auth_token", token)
  return data
}

export async function register(input: { email: string; username: string; full_name: string; password: string }) {
  return apiFetch("/api/auth/register", { method: "POST", body: JSON.stringify(input) })
}

export function logout() {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem("auth_token")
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

export async function chatWithEcoAssistant(message: string) {
  const data = await apiFetch<{ response?: string; message?: string; answer?: string }>("/api/chat", {
    method: "POST",
    body: JSON.stringify({ message }),
  })
  const response = data.response ?? data.message ?? data.answer
  if (!response) throw new Error("The AI service returned an empty response")
  return response
}

export async function classifyWaste(image: File) {
  const formData = new FormData()
  formData.append("file", image)
  return apiFetch<{
    category: string
    confidence: number
    disposal: string
    tips: string[]
    environmental_impact: string
    points_earned: number
  }>("/api/classify", { method: "POST", body: formData })
}
