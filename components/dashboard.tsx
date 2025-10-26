"use client"

import { Card } from "@/components/ui/card"
import { HelpCircle, TrendingUp, TrendingDown, AlertTriangle, Sparkles, DollarSign, Calendar } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"
import { getUsername } from "@/lib/auth"

export function Dashboard() {
  const username = getUsername() || "Usuario"

  const status = "success" // 'success' | 'warning' | 'danger'
  const cashAmount = 2450000
  const daysRunway = 45

  const statusConfig = {
    success: {
      label: "Excelente",
      sublabel: "Tu negocio está saludable",
    },
    warning: {
      label: "Precaución",
      sublabel: "Requiere atención",
    },
    danger: {
      label: "Urgente",
      sublabel: "Acción inmediata necesaria",
    },
  }

  const expenseData = [
    { name: "Inventario", value: 850000, color: "#f97316" },
    { name: "Servicios", value: 320000, color: "#fb923c" },
    { name: "Arriendo", value: 450000, color: "#fdba74" },
    { name: "Sueldos", value: 600000, color: "#fed7aa" },
    { name: "Otros", value: 180000, color: "#ffedd5" },
  ]

  const salesData = [
    { month: "Ene", ventas: 1200000 },
    { month: "Feb", ventas: 1450000 },
    { month: "Mar", ventas: 1350000 },
    { month: "Abr", ventas: 1800000 },
    { month: "May", ventas: 2100000 },
    { month: "Jun", ventas: 2450000 },
  ]

  const cashFlowData = [
    { day: "L", amount: 2100000 },
    { day: "M", amount: 2250000 },
    { day: "M", amount: 2200000 },
    { day: "J", amount: 2350000 },
    { day: "V", amount: 2450000 },
  ]

  const currentStatus = statusConfig[status]

  return (
    <div className="px-6 py-8 space-y-6 max-w-7xl">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Hola, {username}!</h1>
          <p className="text-muted-foreground mt-1">Dashboard Financiero</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-muted rounded-full transition-colors">
            <HelpCircle className="w-5 h-5 text-muted-foreground" />
          </button>
          {/* Traffic Light - Very Small Corner Indicator */}
          <div className="relative">
            <div className="w-8 bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg p-1 shadow-md border border-gray-700">
              <div className="space-y-0.5">
                <div
                  className={`w-5 h-5 rounded-full mx-auto transition-all duration-500 ${
                    status === "danger" ? "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" : "bg-gray-700/50"
                  }`}
                />
                <div
                  className={`w-5 h-5 rounded-full mx-auto transition-all duration-500 ${
                    status === "warning" ? "bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.8)]" : "bg-gray-700/50"
                  }`}
                />
                <div
                  className={`w-5 h-5 rounded-full mx-auto transition-all duration-500 ${
                    status === "success" ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" : "bg-gray-700/50"
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Cash Available */}
        <Card className="p-5 bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-muted-foreground">Caja Actual</div>
            <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-orange-600" />
            </div>
          </div>
          <div className="text-2xl font-bold">${(cashAmount / 1000).toFixed(0)}k</div>
          <div className="text-xs text-emerald-600 font-medium mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            +12% vs mes anterior
          </div>
        </Card>

        {/* Days Runway */}
        <Card className="p-5 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-muted-foreground">Días de Cobertura</div>
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
              <Calendar className="w-4 h-4 text-blue-600" />
            </div>
          </div>
          <div className="text-2xl font-bold">{daysRunway} días</div>
          <div className="text-xs text-emerald-600 font-medium mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            Saludable
          </div>
        </Card>

        {/* Monthly Sales */}
        <Card className="p-5 bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-muted-foreground">Ventas del Mes</div>
            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
            </div>
          </div>
          <div className="text-2xl font-bold">$2.45M</div>
          <div className="text-xs text-emerald-600 font-medium mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            +104% vs anterior
          </div>
        </Card>

        {/* Monthly Expenses */}
        <Card className="p-5 bg-gradient-to-br from-rose-50 to-pink-50 border-rose-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-muted-foreground">Gastos del Mes</div>
            <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center">
              <TrendingDown className="w-4 h-4 text-rose-600" />
            </div>
          </div>
          <div className="text-2xl font-bold">$2.40M</div>
          <div className="text-xs text-rose-600 font-medium mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            +30% vs anterior
          </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Sales Trend - Takes 2 columns */}
        <Card className="p-6 md:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Tendencia de Ventas</h3>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
              <Tooltip
                formatter={(value: number) => `$${value.toLocaleString("es-CL")}`}
                contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb" }}
              />
              <Bar dataKey="ventas" fill="#f97316" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Expense Distribution */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Gastos por Categoría</h3>
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={expenseData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={90}
                fill="#8884d8"
                dataKey="value"
              >
                {expenseData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => `$${value.toLocaleString("es-CL")}`}
                contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Alert Cards */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Alertas y Recomendaciones</h2>

        <Card className="p-5 border-l-4 border-l-amber-500 bg-amber-50/50 hover:shadow-md transition-shadow">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold">Gasto alto en Inventario</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Has gastado 30% más que el mes pasado en esta categoría
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-5 border-l-4 border-l-orange-500 bg-orange-50/50 hover:shadow-md transition-shadow">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-orange-600" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold">Producto 'Café Premium' con bajo margen</h3>
              <p className="text-sm text-muted-foreground mt-1">
                El margen de ganancia es solo 15%. Considera ajustar el precio
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-5 border-l-4 border-l-emerald-500 bg-emerald-50/50 hover:shadow-md transition-shadow">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-emerald-600" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold">Fondo 'Capital Semilla' disponible</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Tu Tutor IA encontró una oportunidad perfecta para ti
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
