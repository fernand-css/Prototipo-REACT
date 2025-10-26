"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { CheckCircle, Store, TrendingUp, BarChart3, Shield, Zap, Users } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [requestForm, setRequestForm] = useState({
    nombre: "",
    correo: "",
    negocio: "",
    telefono: "",
    mensaje: "",
  })

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 500))

    if (username === "admin@admin.cl" && password === "1234") {
      localStorage.setItem("userType", "admin")
      localStorage.setItem("username", username)
      router.push("/admin")
    } else if (username === "Carlos@correo.cl" && password === "12345") {
      localStorage.setItem("userType", "client")
      localStorage.setItem("username", username)
      router.push("/dashboard")
    } else {
      const clients = JSON.parse(localStorage.getItem("clients") || "[]")
      const client = clients.find((c: any) => c.email === username && c.password === password)

      if (client) {
        if (client.accessStatus === "Blocked") {
          setError("Your access has been blocked. Please contact support.")
        } else {
          localStorage.setItem("userType", "client")
          localStorage.setItem("username", username)
          router.push("/dashboard")
        }
      } else {
        setError("Invalid credentials. Please try again.")
      }
      setIsLoading(false)
    }
  }

  const handleRequestAccess = (e: React.FormEvent) => {
    e.preventDefault()

    const existingRequests = JSON.parse(localStorage.getItem("accessRequests") || "[]")
    const newRequest = {
      id: Date.now(),
      ...requestForm,
      status: "pending",
      date: new Date().toISOString(),
    }
    localStorage.setItem("accessRequests", JSON.stringify([...existingRequests, newRequest]))

    setRequestForm({
      nombre: "",
      correo: "",
      negocio: "",
      telefono: "",
      mensaje: "",
    })
    setShowSuccessModal(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-white">
      <nav className="border-b border-orange-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg">
                <Store className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-gray-900">MiniMarket Pro</span>
                <p className="text-xs text-muted-foreground">Gestión Inteligente</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="hidden md:flex bg-transparent">
              Contactar Ventas
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16 space-y-6">
            <div className="inline-block px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold mb-4">
              Software para Minimarkets y Microempresas en Chile
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-balance leading-tight">
              Gestiona tu negocio de forma{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600">
                simple y eficiente
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Control total de ventas, inventario, gastos y finanzas. Diseñado especialmente para minimarkets y
              microempresas chilenas.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Control de Ventas</h3>
              <p className="text-sm text-muted-foreground">
                Registra ventas rápidamente y genera boletas según normativa SII
              </p>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Gestión de Gastos</h3>
              <p className="text-sm text-muted-foreground">
                Controla tus gastos fijos y variables con reportes detallados
              </p>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Seguro y Confiable</h3>
              <p className="text-sm text-muted-foreground">Tus datos protegidos con tecnología de última generación</p>
            </Card>
          </div>

          {/* Login and Request Access Section */}
          <div className="max-w-md mx-auto space-y-8">
            {/* Login Card */}
            <Card className="w-full shadow-xl">
              <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold">Iniciar Sesión</CardTitle>
                <CardDescription>Accede a tu panel de control</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="username">Correo Electrónico</Label>
                    <Input
                      id="username"
                      type="text"
                      placeholder="tu@correo.cl"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      disabled={isLoading}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Contraseña</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Ingresa tu contraseña"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      disabled={isLoading}
                    />
                  </div>
                  {error && <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>}
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Ingresando..." : "Ingresar"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Request Access Form */}
            <Card className="w-full shadow-xl">
              <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold">Solicitar Acceso</CardTitle>
                <CardDescription>Comienza a usar MiniMarket Pro hoy</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleRequestAccess} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="nombre">Nombre Completo</Label>
                    <Input
                      id="nombre"
                      type="text"
                      placeholder="Juan Pérez"
                      value={requestForm.nombre}
                      onChange={(e) => setRequestForm({ ...requestForm, nombre: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="correo">Dirección de Correo</Label>
                    <Input
                      id="correo"
                      type="email"
                      placeholder="tu@correo.cl"
                      value={requestForm.correo}
                      onChange={(e) => setRequestForm({ ...requestForm, correo: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="negocio">Nombre del Negocio</Label>
                    <Input
                      id="negocio"
                      type="text"
                      placeholder="Minimarket El Ahorro"
                      value={requestForm.negocio}
                      onChange={(e) => setRequestForm({ ...requestForm, negocio: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telefono">Número Telefónico</Label>
                    <Input
                      id="telefono"
                      type="tel"
                      placeholder="+56 9 1234 5678"
                      value={requestForm.telefono}
                      onChange={(e) => setRequestForm({ ...requestForm, telefono: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mensaje">Mensaje (Opcional)</Label>
                    <Textarea
                      id="mensaje"
                      placeholder="Cuéntanos sobre tu negocio..."
                      value={requestForm.mensaje}
                      onChange={(e) => setRequestForm({ ...requestForm, mensaje: e.target.value })}
                      rows={2}
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    Pedir Acceso
                  </Button>
                  <div className="text-center text-xs text-muted-foreground pt-2 flex items-center justify-center gap-2">
                    <Zap className="w-3 h-3 text-orange-600" />
                    Powered by <span className="font-semibold text-orange-600">Cloudflare</span>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Social Proof */}
          <div className="mt-16 text-center">
            <div className="flex items-center justify-center gap-2 text-muted-foreground mb-4">
              <Users className="w-5 h-5" />
              <p className="text-sm">Más de 500 minimarkets confían en nosotros</p>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
        <DialogContent>
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-emerald-600" />
              </div>
            </div>
            <DialogTitle className="text-center text-2xl">¡Solicitud Enviada!</DialogTitle>
            <DialogDescription className="text-center text-base pt-2">
              Tu solicitud de acceso ha sido enviada exitosamente. Nuestro equipo la revisará y te contactaremos pronto.
            </DialogDescription>
          </DialogHeader>
          <Button onClick={() => setShowSuccessModal(false)} className="w-full mt-4">
            Entendido
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  )
}
