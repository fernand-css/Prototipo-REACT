"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { TrendingDown, Calendar, Plus, Filter, Eye } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type Expense = {
  id: string
  category: string
  amount: number
  date: string
  description: string
  timestamp: number
}

const EXPENSE_CATEGORIES = ["Arriendo", "Servicios", "Productos", "Bienes", "Sueldos", "Otros"]

export function Expenses() {
  const [expenses, setExpenses] = useState<Expense[]>([
    {
      id: "1",
      category: "Productos",
      amount: 450000,
      date: "15 Sep 2025",
      description: "Compra de inventario mensual",
      timestamp: Date.now() - 86400000 * 2,
    },
    {
      id: "2",
      category: "Arriendo",
      amount: 300000,
      date: "01 Sep 2025",
      description: "Arriendo local comercial",
      timestamp: Date.now() - 86400000 * 16,
    },
    {
      id: "3",
      category: "Servicios",
      amount: 85000,
      date: "10 Sep 2025",
      description: "Luz, agua y gas",
      timestamp: Date.now() - 86400000 * 7,
    },
    {
      id: "4",
      category: "Sueldos",
      amount: 420000,
      date: "20 Sep 2025",
      description: "Pago de sueldos empleados",
      timestamp: Date.now() - 86400000 * 1,
    },
    {
      id: "5",
      category: "Productos",
      amount: 380000,
      date: "12 Feb 2025",
      description: "Reposición de stock verano",
      timestamp: new Date("2025-02-12").getTime(),
    },
    {
      id: "6",
      category: "Arriendo",
      amount: 300000,
      date: "01 Feb 2025",
      description: "Arriendo local comercial",
      timestamp: new Date("2025-02-01").getTime(),
    },
    {
      id: "7",
      category: "Servicios",
      amount: 95000,
      date: "08 Feb 2025",
      description: "Servicios básicos febrero",
      timestamp: new Date("2025-02-08").getTime(),
    },
    {
      id: "8",
      category: "Otros",
      amount: 45000,
      date: "20 Feb 2025",
      description: "Reparación de refrigerador",
      timestamp: new Date("2025-02-20").getTime(),
    },
    {
      id: "9",
      category: "Productos",
      amount: 520000,
      date: "15 Jun 2024",
      description: "Compra mayorista invierno",
      timestamp: new Date("2024-06-15").getTime(),
    },
    {
      id: "10",
      category: "Arriendo",
      amount: 280000,
      date: "01 Mar 2024",
      description: "Arriendo local comercial",
      timestamp: new Date("2024-03-01").getTime(),
    },
    {
      id: "11",
      category: "Sueldos",
      amount: 380000,
      date: "30 Sep 2024",
      description: "Pago de sueldos septiembre",
      timestamp: new Date("2024-09-30").getTime(),
    },
    {
      id: "12",
      category: "Bienes",
      amount: 150000,
      date: "10 Nov 2024",
      description: "Compra de estantería nueva",
      timestamp: new Date("2024-11-10").getTime(),
    },
    {
      id: "13",
      category: "Servicios",
      amount: 78000,
      date: "05 Dic 2024",
      description: "Servicios básicos diciembre",
      timestamp: new Date("2024-12-05").getTime(),
    },
    {
      id: "14",
      category: "Productos",
      amount: 420000,
      date: "20 Abr 2023",
      description: "Inventario otoño",
      timestamp: new Date("2023-04-20").getTime(),
    },
    {
      id: "15",
      category: "Arriendo",
      amount: 250000,
      date: "01 Ene 2023",
      description: "Arriendo local comercial",
      timestamp: new Date("2023-01-01").getTime(),
    },
    {
      id: "16",
      category: "Sueldos",
      amount: 350000,
      date: "31 Jul 2023",
      description: "Pago de sueldos julio",
      timestamp: new Date("2023-07-31").getTime(),
    },
    {
      id: "17",
      category: "Otros",
      amount: 85000,
      date: "15 Oct 2023",
      description: "Mantenimiento general",
      timestamp: new Date("2023-10-15").getTime(),
    },
    {
      id: "18",
      category: "Servicios",
      amount: 72000,
      date: "08 Dic 2023",
      description: "Servicios básicos diciembre",
      timestamp: new Date("2023-12-08").getTime(),
    },
  ])

  const [open, setOpen] = useState(false)
  const [category, setCategory] = useState("")
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")

  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")

  const [detailsOpen, setDetailsOpen] = useState(false)
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null)

  const [totalPeriod, setTotalPeriod] = useState<"month" | "semester" | "year">("month")

  const getDateRange = (period: string) => {
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

    switch (period) {
      case "day":
        return { start: today.getTime(), end: now.getTime() }
      case "week":
        const weekStart = new Date(today)
        weekStart.setDate(today.getDate() - 7)
        return { start: weekStart.getTime(), end: now.getTime() }
      case "month":
        const monthStart = new Date(today)
        monthStart.setMonth(today.getMonth() - 1)
        return { start: monthStart.getTime(), end: now.getTime() }
      case "semester":
        const semesterStart = new Date(today)
        semesterStart.setMonth(today.getMonth() - 6)
        return { start: semesterStart.getTime(), end: now.getTime() }
      case "year":
        const yearStart = new Date(today)
        yearStart.setFullYear(today.getFullYear() - 1)
        return { start: yearStart.getTime(), end: now.getTime() }
      case "custom":
        if (startDate && endDate) {
          return {
            start: new Date(startDate).getTime(),
            end: new Date(endDate).getTime() + 86400000,
          }
        }
        return null
      default:
        return null
    }
  }

  const filterExpenses = (period: string) => {
    const range = getDateRange(period)
    if (!range) return expenses

    let filtered = expenses.filter((exp) => exp.timestamp >= range.start && exp.timestamp <= range.end)

    if (categoryFilter !== "all") {
      filtered = filtered.filter((exp) => exp.category === categoryFilter)
    }

    return filtered
  }

  const getTotalExpenses = () => {
    const filtered = filterExpenses(totalPeriod)
    return filtered.reduce((sum, expense) => sum + expense.amount, 0)
  }

  const totalExpenses = getTotalExpenses()
  const dayExpenses = filterExpenses("day")
  const weekExpenses = filterExpenses("week")
  const semesterExpenses = filterExpenses("semester")
  const yearExpenses = filterExpenses("year")
  const customExpenses = filterExpenses("custom")

  const handleAddExpense = () => {
    if (!category || !amount) return

    const newExpense: Expense = {
      id: Date.now().toString(),
      category,
      amount: Number.parseFloat(amount) || 0,
      description: description || "Sin descripción",
      date: new Date().toLocaleDateString("es-CL", { day: "2-digit", month: "short", year: "numeric" }),
      timestamp: Date.now(),
    }

    setExpenses([newExpense, ...expenses])
    setOpen(false)
    setCategory("")
    setAmount("")
    setDescription("")
  }

  const showExpenseDetails = (expense: Expense) => {
    setSelectedExpense(expense)
    setDetailsOpen(true)
  }

  const ExpenseList = ({ expenses, title }: { expenses: Expense[]; title: string }) => {
    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0)

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg">{title}</h3>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Total</p>
            <p className="text-xl font-bold text-orange-600">${total.toLocaleString("es-CL")}</p>
          </div>
        </div>

        {expenses.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">No hay gastos en este período</p>
          </Card>
        ) : (
          <div className="space-y-3">
            {expenses.map((expense) => (
              <Card key={expense.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{expense.category}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{expense.description}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="w-3 h-3 text-muted-foreground" />
                      <p className="text-xs text-muted-foreground">{expense.date}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="mt-2 h-7 text-xs"
                      onClick={() => showExpenseDetails(expense)}
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      Ver Detalles
                    </Button>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">${expense.amount.toLocaleString("es-CL")}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Gastos</h1>
          <p className="text-sm text-muted-foreground">Seguimiento de tus gastos</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Agregar
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Agregar Gasto</DialogTitle>
              <DialogDescription>Registra un nuevo gasto en tu sistema</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="category">Categoría</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona una categoría" />
                  </SelectTrigger>
                  <SelectContent>
                    {EXPENSE_CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Monto</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción</Label>
                <Textarea
                  id="description"
                  placeholder="Describe el gasto..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                />
              </div>

              <Button onClick={handleAddExpense} className="w-full">
                Agregar Gasto
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="p-6 bg-red-50 border-red-200">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm text-muted-foreground">Total de gastos</p>
            <p className="text-3xl font-bold">${totalExpenses.toLocaleString("es-CL")}</p>
          </div>
          <TrendingDown className="w-8 h-8 text-red-600" />
        </div>
        <div className="flex gap-2">
          <Button
            variant={totalPeriod === "month" ? "default" : "outline"}
            size="sm"
            onClick={() => setTotalPeriod("month")}
            className="flex-1"
          >
            Mensual
          </Button>
          <Button
            variant={totalPeriod === "semester" ? "default" : "outline"}
            size="sm"
            onClick={() => setTotalPeriod("semester")}
            className="flex-1"
          >
            Semestral
          </Button>
          <Button
            variant={totalPeriod === "year" ? "default" : "outline"}
            size="sm"
            onClick={() => setTotalPeriod("year")}
            className="flex-1"
          >
            Anual
          </Button>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center gap-4">
          <Filter className="w-5 h-5 text-muted-foreground" />
          <div className="flex-1">
            <Label className="text-sm">Filtrar por categoría</Label>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las categorías</SelectItem>
                {EXPENSE_CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      <Tabs defaultValue="day" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="day">Día</TabsTrigger>
          <TabsTrigger value="week">Semana</TabsTrigger>
          <TabsTrigger value="semester">Semestre</TabsTrigger>
          <TabsTrigger value="year">Año</TabsTrigger>
          <TabsTrigger value="custom">Personalizado</TabsTrigger>
        </TabsList>

        <TabsContent value="day" className="mt-6">
          <ExpenseList expenses={dayExpenses} title="Gastos del Día" />
        </TabsContent>

        <TabsContent value="week" className="mt-6">
          <ExpenseList expenses={weekExpenses} title="Gastos Semanales" />
        </TabsContent>

        <TabsContent value="semester" className="mt-6">
          <ExpenseList expenses={semesterExpenses} title="Gastos del Semestre" />
        </TabsContent>

        <TabsContent value="year" className="mt-6">
          <ExpenseList expenses={yearExpenses} title="Gastos del Año" />
        </TabsContent>

        <TabsContent value="custom" className="mt-6 space-y-4">
          <Card className="p-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Fecha Inicio</Label>
                <Input id="startDate" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate">Fecha Fin</Label>
                <Input id="endDate" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
              </div>
            </div>
          </Card>
          <ExpenseList expenses={customExpenses} title="Gastos Personalizados" />
        </TabsContent>
      </Tabs>

      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Detalles del Gasto</DialogTitle>
          </DialogHeader>
          {selectedExpense && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label className="text-muted-foreground">Categoría</Label>
                <p className="font-semibold text-lg">{selectedExpense.category}</p>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Monto</Label>
                <p className="font-bold text-2xl text-orange-600">${selectedExpense.amount.toLocaleString("es-CL")}</p>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Fecha</Label>
                <p className="font-medium">{selectedExpense.date}</p>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Descripción</Label>
                <p className="text-sm">{selectedExpense.description}</p>
              </div>
              <Button onClick={() => setDetailsOpen(false)} className="w-full">
                Cerrar
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
