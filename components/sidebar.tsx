"use client"

import { Home, ShoppingCart, TrendingDown, Package, DollarSign, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SidebarProps {
  activeTab: string
  onTabChange: (tab: string) => void
  onLogout?: () => void
}

export function Sidebar({ activeTab, onTabChange, onLogout }: SidebarProps) {
  const tabs = [
    { id: "dashboard", label: "Inicio", icon: Home },
    { id: "sales", label: "Ventas", icon: ShoppingCart },
    { id: "expenses", label: "Gastos", icon: TrendingDown },
    { id: "products", label: "Productos", icon: Package },
    { id: "financing", label: "Fondos", icon: DollarSign },
  ]

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo/Brand */}
      <div className="p-6 border-b border-sidebar-border">
        <h2 className="text-xl font-bold text-sidebar-foreground">Mi Negocio</h2>
        <p className="text-xs text-sidebar-foreground/60 mt-1">Gestión Financiera</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{tab.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border space-y-3">
        {onLogout && (
          <Button
            onClick={onLogout}
            variant="outline"
            className="w-full gap-2 bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent/80"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        )}
        <div className="text-xs text-sidebar-foreground/60 text-center">Powered by Tutor IA</div>
      </div>
    </aside>
  )
}
