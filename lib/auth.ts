// Simple authentication utilities

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false
  return localStorage.getItem("userType") !== null
}

export function getUserType(): "admin" | "client" | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem("userType") as "admin" | "client" | null
}

export function getUsername(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem("username")
}

export function logout() {
  if (typeof window === "undefined") return
  localStorage.removeItem("userType")
  localStorage.removeItem("username")
}

export function validateClientCredentials(email: string, password: string): { valid: boolean; client?: any } {
  if (typeof window === "undefined") return { valid: false }

  const clients = JSON.parse(localStorage.getItem("clients") || "[]")
  const client = clients.find((c: any) => c.email === email && c.password === password)

  if (client) {
    return { valid: true, client }
  }

  return { valid: false }
}
