"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Dashboard } from "@/components/dashboard"
import { Sales } from "@/components/sales"
import { Expenses } from "@/components/expenses"
import { Products } from "@/components/products"
import { Financing } from "@/components/financing"
import { Sidebar } from "@/components/sidebar"
import { ProtectedRoute } from "@/components/protected-route"
import { logout } from "@/lib/auth"

function DashboardContent() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("dashboard")

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} onLogout={handleLogout} />

      <main className="flex-1 overflow-auto">
        {activeTab === "dashboard" && <Dashboard />}
        {activeTab === "sales" && <Sales />}
        {activeTab === "expenses" && <Expenses />}
        {activeTab === "products" && <Products />}
        {activeTab === "financing" && <Financing />}
      </main>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <ProtectedRoute allowedUserType="client">
      <DashboardContent />
    </ProtectedRoute>
  )
}
