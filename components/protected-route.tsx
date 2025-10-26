"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getUserType, getUsername } from "@/lib/auth"

interface ProtectedRouteProps {
  children: React.ReactNode
  allowedUserType: "admin" | "client"
}

export function ProtectedRoute({ children, allowedUserType }: ProtectedRouteProps) {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const userType = getUserType()
    const username = getUsername()

    if (!userType || !username) {
      router.push("/login")
      return
    }

    if (userType !== allowedUserType) {
      router.push("/login")
      return
    }

    setIsAuthorized(true)
    setIsLoading(false)
  }, [router, allowedUserType])

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  if (!isAuthorized) {
    return null
  }

  return <>{children}</>
}
