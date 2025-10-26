"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { logout } from "@/lib/auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  LogOut,
  User,
  Mail,
  Calendar,
  Users,
  CreditCard,
  UserCheck,
  Crown,
  Trash2,
  Ban,
  CheckCircle,
  FileText,
  Phone,
  Building2,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  ClipboardList,
  Key,
  Send,
} from "lucide-react"
import { ProtectedRoute } from "@/components/protected-route"
import { getUsername } from "@/lib/auth"

type ClientStatus = "Free" | "Premium"
type AccessStatus = "Active" | "Blocked"

interface Client {
  id: number
  name: string
  email: string
  password?: string
  subscriptionType: ClientStatus
  accessStatus: AccessStatus
  joinDate: string
  lastLogin: string
}

interface AccessRequest {
  id: number
  nombre: string
  correo: string
  negocio: string
  telefono: string
  mensaje: string
  status: "pending" | "approved" | "declined"
  date: string
}

function AdminContent() {
  const router = useRouter()
  const username = getUsername()

  const [activeModule, setActiveModule] = useState<"clients" | "requests">("clients")

  const [clients, setClients] = useState<Client[]>([])
  const [requests, setRequests] = useState<AccessRequest[]>([])
  const [showApprovalModal, setShowApprovalModal] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [showPasswordConfirmModal, setShowPasswordConfirmModal] = useState(false)
  const [selectedClientForPassword, setSelectedClientForPassword] = useState<Client | null>(null)
  const [newTempPassword, setNewTempPassword] = useState("")
  const [approvedRequestData, setApprovedRequestData] = useState<{
    nombre: string
    correo: string
    password: string
  } | null>(null)

  useEffect(() => {
    const savedClients = localStorage.getItem("clients")
    if (savedClients) {
      setClients(JSON.parse(savedClients))
    } else {
      // Initialize with default clients
      const defaultClients = [
        {
          id: 1,
          name: "Carlos Rodriguez",
          email: "Carlos@correo.cl",
          password: "12345",
          subscriptionType: "Premium" as ClientStatus,
          accessStatus: "Active" as AccessStatus,
          joinDate: "2024-01-15",
          lastLogin: "2025-01-17",
        },
        {
          id: 2,
          name: "Maria Gonzalez",
          email: "maria@correo.cl",
          password: "pass123",
          subscriptionType: "Free" as ClientStatus,
          accessStatus: "Active" as AccessStatus,
          joinDate: "2024-02-20",
          lastLogin: "2025-01-16",
        },
      ]
      setClients(defaultClients)
      localStorage.setItem("clients", JSON.stringify(defaultClients))
    }

    const savedRequests = localStorage.getItem("accessRequests")
    if (savedRequests) {
      setRequests(JSON.parse(savedRequests))
    }
  }, [])

  useEffect(() => {
    if (clients.length > 0) {
      localStorage.setItem("clients", JSON.stringify(clients))
    }
  }, [clients])

  useEffect(() => {
    if (requests.length > 0) {
      localStorage.setItem("accessRequests", JSON.stringify(requests))
    }
  }, [requests])

  const totalClients = clients.length
  const freeClients = clients.filter((c) => c.subscriptionType === "Free").length
  const premiumClients = clients.filter((c) => c.subscriptionType === "Premium").length
  const monthlySubscriptions = premiumClients * 20

  const totalRequests = requests.length
  const approvedRequests = requests.filter((r) => r.status === "approved").length
  const declinedRequests = requests.filter((r) => r.status === "declined").length
  const pendingRequests = requests.filter((r) => r.status === "pending")
  const approvedRequestsList = requests.filter((r) => r.status === "approved")
  const declinedRequestsList = requests.filter((r) => r.status === "declined")

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  const handleDeleteClient = (id: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar este cliente?")) {
      setClients(clients.filter((client) => client.id !== id))
    }
  }

  const handleToggleAccess = (id: number) => {
    setClients(
      clients.map((client) =>
        client.id === id
          ? { ...client, accessStatus: client.accessStatus === "Active" ? "Blocked" : "Active" }
          : client,
      ),
    )
  }

  const handleToggleSubscription = (id: number) => {
    setClients(
      clients.map((client) =>
        client.id === id
          ? { ...client, subscriptionType: client.subscriptionType === "Free" ? "Premium" : "Free" }
          : client,
      ),
    )
  }

  const handleSendNewPassword = (client: Client) => {
    setSelectedClientForPassword(client)
    setShowPasswordConfirmModal(true)
  }

  const confirmSendNewPassword = () => {
    if (selectedClientForPassword) {
      const tempPassword = Math.random().toString(36).slice(-8)
      setNewTempPassword(tempPassword)

      // Update client password
      setClients(
        clients.map((client) =>
          client.id === selectedClientForPassword.id ? { ...client, password: tempPassword } : client,
        ),
      )

      setShowPasswordConfirmModal(false)
      setShowPasswordModal(true)
    }
  }

  const handleApproveRequest = (id: number) => {
    const request = requests.find((r) => r.id === id)
    if (request) {
      const tempPassword = Math.random().toString(36).slice(-8)

      // Create new client from approved request
      const newClient: Client = {
        id: Date.now(),
        name: request.nombre,
        email: request.correo,
        password: tempPassword,
        subscriptionType: "Free",
        accessStatus: "Active",
        joinDate: new Date().toISOString().split("T")[0],
        lastLogin: "Never",
      }

      setClients([...clients, newClient])
      setRequests(requests.map((r) => (r.id === id ? { ...r, status: "approved" as const } : r)))

      setApprovedRequestData({
        nombre: request.nombre,
        correo: request.correo,
        password: tempPassword,
      })
      setShowApprovalModal(true)
    }
  }

  const handleDeclineRequest = (id: number) => {
    if (confirm("¿Estás seguro de que deseas rechazar esta solicitud?")) {
      setRequests(requests.map((r) => (r.id === id ? { ...r, status: "declined" as const } : r)))
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="w-64 border-r border-border bg-card flex flex-col">
        <div className="p-6">
          <h2 className="text-lg font-bold text-foreground">Admin Panel</h2>
          <p className="text-sm text-muted-foreground">{username}</p>
        </div>
        <nav className="flex-1 space-y-1 px-3">
          <button
            onClick={() => setActiveModule("clients")}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeModule === "clients" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"
            }`}
          >
            <Users className="w-4 h-4" />
            Gestión de Clientes
          </button>
          <button
            onClick={() => setActiveModule("requests")}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeModule === "requests"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted"
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            Solicitudes de Acceso
          </button>
        </nav>
        <div className="p-3 border-t border-border">
          <Button onClick={handleLogout} variant="outline" className="w-full gap-2 bg-transparent">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <header className="border-b border-border bg-card">
          <div className="px-6 py-4">
            <h1 className="text-2xl font-bold text-foreground">
              {activeModule === "clients" ? "Gestión de Clientes" : "Solicitudes de Acceso"}
            </h1>
            <p className="text-sm text-muted-foreground">
              {activeModule === "clients"
                ? "Administra y visualiza todos los clientes del sistema"
                : "Revisa y gestiona las solicitudes de acceso"}
            </p>
          </div>
        </header>

        <main className="p-6 space-y-6">
          {activeModule === "clients" ? (
            <>
              {/* Client Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium text-muted-foreground">Total Clientes</CardTitle>
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                        <Users className="w-4 h-4 text-blue-600" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{totalClients}</div>
                    <p className="text-xs text-muted-foreground mt-1">Usuarios registrados</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium text-muted-foreground">
                        Suscripciones Mensuales
                      </CardTitle>
                      <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                        <CreditCard className="w-4 h-4 text-emerald-600" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${monthlySubscriptions.toFixed(2)}</div>
                    <p className="text-xs text-muted-foreground mt-1">Ingresos mensuales</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium text-muted-foreground">Clientes Free</CardTitle>
                      <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                        <UserCheck className="w-4 h-4 text-orange-600" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{freeClients}</div>
                    <p className="text-xs text-muted-foreground mt-1">Plan gratuito</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium text-muted-foreground">Clientes Premium</CardTitle>
                      <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                        <Crown className="w-4 h-4 text-purple-600" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{premiumClients}</div>
                    <p className="text-xs text-muted-foreground mt-1">Plan premium</p>
                  </CardContent>
                </Card>
              </div>

              {/* Client List */}
              <Card>
                <CardHeader>
                  <CardTitle>Lista de Clientes</CardTitle>
                  <CardDescription>Gestiona y visualiza todos los clientes del sistema</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {clients.map((client) => (
                      <div
                        key={client.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <User className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground">{client.name}</h3>
                            <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Mail className="w-3 h-3" />
                                {client.email}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                Joined: {client.joinDate}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right space-y-1">
                            <div className="flex gap-2">
                              <div
                                className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                                  client.subscriptionType === "Premium"
                                    ? "bg-purple-100 text-purple-700"
                                    : "bg-gray-100 text-gray-700"
                                }`}
                              >
                                {client.subscriptionType}
                              </div>
                              <div
                                className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                                  client.accessStatus === "Active"
                                    ? "bg-emerald-100 text-emerald-700"
                                    : "bg-red-100 text-red-700"
                                }`}
                              >
                                {client.accessStatus}
                              </div>
                            </div>
                            <p className="text-xs text-muted-foreground">Last login: {client.lastLogin}</p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleSendNewPassword(client)}
                              className="gap-1 text-blue-600"
                              title="Enviar nueva contraseña temporal"
                            >
                              <Send className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleToggleSubscription(client.id)}
                              className="gap-1"
                              title={`Cambiar a ${client.subscriptionType === "Free" ? "Premium" : "Free"}`}
                            >
                              {client.subscriptionType === "Free" ? (
                                <Crown className="w-4 h-4" />
                              ) : (
                                <UserCheck className="w-4 h-4" />
                              )}
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleToggleAccess(client.id)}
                              className={`gap-1 ${
                                client.accessStatus === "Blocked" ? "text-emerald-600" : "text-amber-600"
                              }`}
                              title={client.accessStatus === "Active" ? "Bloquear acceso" : "Desbloquear acceso"}
                            >
                              {client.accessStatus === "Active" ? (
                                <Ban className="w-4 h-4" />
                              ) : (
                                <CheckCircle className="w-4 h-4" />
                              )}
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDeleteClient(client.id)}
                              className="gap-1 text-red-600 hover:bg-red-50"
                              title="Eliminar cliente"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium text-muted-foreground">Total de Peticiones</CardTitle>
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                        <FileText className="w-4 h-4 text-blue-600" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{totalRequests}</div>
                    <p className="text-xs text-muted-foreground mt-1">Solicitudes totales</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium text-muted-foreground">Peticiones Aceptadas</CardTitle>
                      <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                        <ThumbsUp className="w-4 h-4 text-emerald-600" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{approvedRequests}</div>
                    <p className="text-xs text-muted-foreground mt-1">Solicitudes aprobadas</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-rose-50 border-red-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium text-muted-foreground">Peticiones Rechazadas</CardTitle>
                      <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                        <ThumbsDown className="w-4 h-4 text-red-600" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{declinedRequests}</div>
                    <p className="text-xs text-muted-foreground mt-1">Solicitudes rechazadas</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Gestión de Solicitudes</CardTitle>
                  <CardDescription>Revisa y gestiona las solicitudes de acceso al sistema</CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="pending" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="pending">Pendientes ({pendingRequests.length})</TabsTrigger>
                      <TabsTrigger value="approved">Aprobadas ({approvedRequests})</TabsTrigger>
                      <TabsTrigger value="declined">Rechazadas ({declinedRequests})</TabsTrigger>
                    </TabsList>

                    <TabsContent value="pending" className="space-y-4 mt-4">
                      {pendingRequests.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">No hay solicitudes pendientes</div>
                      ) : (
                        pendingRequests.map((request) => (
                          <div
                            key={request.id}
                            className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                          >
                            <div className="flex items-start justify-between">
                              <div className="space-y-3 flex-1">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                                    <User className="w-5 h-5 text-blue-600" />
                                  </div>
                                  <div>
                                    <h3 className="font-semibold text-foreground">{request.nombre}</h3>
                                    <p className="text-sm text-muted-foreground">
                                      {new Date(request.date).toLocaleDateString()}
                                    </p>
                                  </div>
                                </div>
                                <div className="grid grid-cols-2 gap-3 text-sm">
                                  <div className="flex items-center gap-2 text-muted-foreground">
                                    <Mail className="w-4 h-4" />
                                    {request.correo}
                                  </div>
                                  <div className="flex items-center gap-2 text-muted-foreground">
                                    <Building2 className="w-4 h-4" />
                                    {request.negocio}
                                  </div>
                                  <div className="flex items-center gap-2 text-muted-foreground">
                                    <Phone className="w-4 h-4" />
                                    {request.telefono}
                                  </div>
                                  {request.mensaje && (
                                    <div className="flex items-start gap-2 text-muted-foreground col-span-2">
                                      <MessageSquare className="w-4 h-4 mt-0.5" />
                                      <span>{request.mensaje}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                              <div className="flex gap-2 ml-4">
                                <Button
                                  size="sm"
                                  onClick={() => handleApproveRequest(request.id)}
                                  className="gap-1 bg-emerald-600 hover:bg-emerald-700"
                                >
                                  <ThumbsUp className="w-4 h-4" />
                                  Aprobar
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleDeclineRequest(request.id)}
                                  className="gap-1 text-red-600 hover:bg-red-50"
                                >
                                  <ThumbsDown className="w-4 h-4" />
                                  Rechazar
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </TabsContent>

                    <TabsContent value="approved" className="space-y-4 mt-4">
                      {approvedRequestsList.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">No hay solicitudes aprobadas</div>
                      ) : (
                        approvedRequestsList.map((request) => (
                          <div key={request.id} className="p-4 border border-emerald-200 bg-emerald-50/50 rounded-lg">
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                                <CheckCircle className="w-5 h-5 text-emerald-600" />
                              </div>
                              <div className="flex-1">
                                <h3 className="font-semibold text-foreground">{request.nombre}</h3>
                                <div className="grid grid-cols-2 gap-2 mt-2 text-sm text-muted-foreground">
                                  <div className="flex items-center gap-2">
                                    <Mail className="w-4 h-4" />
                                    {request.correo}
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Building2 className="w-4 h-4" />
                                    {request.negocio}
                                  </div>
                                </div>
                                <p className="text-xs text-muted-foreground mt-2">
                                  Aprobada el {new Date(request.date).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </TabsContent>

                    <TabsContent value="declined" className="space-y-4 mt-4">
                      {declinedRequestsList.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">No hay solicitudes rechazadas</div>
                      ) : (
                        declinedRequestsList.map((request) => (
                          <div key={request.id} className="p-4 border border-red-200 bg-red-50/50 rounded-lg">
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                                <Ban className="w-5 h-5 text-red-600" />
                              </div>
                              <div className="flex-1">
                                <h3 className="font-semibold text-foreground">{request.nombre}</h3>
                                <div className="grid grid-cols-2 gap-2 mt-2 text-sm text-muted-foreground">
                                  <div className="flex items-center gap-2">
                                    <Mail className="w-4 h-4" />
                                    {request.correo}
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Building2 className="w-4 h-4" />
                                    {request.negocio}
                                  </div>
                                </div>
                                <p className="text-xs text-muted-foreground mt-2">
                                  Rechazada el {new Date(request.date).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </>
          )}
        </main>
      </div>

      <Dialog open={showPasswordConfirmModal} onOpenChange={setShowPasswordConfirmModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-center text-xl">Confirmar Envío de Contraseña</DialogTitle>
            <DialogDescription className="text-center pt-2">
              ¿Estás seguro de que deseas generar y enviar una nueva contraseña temporal a{" "}
              <span className="font-semibold">{selectedClientForPassword?.name}</span>?
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button variant="outline" onClick={() => setShowPasswordConfirmModal(false)} className="flex-1">
              Cancelar
            </Button>
            <Button onClick={confirmSendNewPassword} className="flex-1">
              Confirmar
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showPasswordModal} onOpenChange={setShowPasswordModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                <Key className="w-10 h-10 text-blue-600" />
              </div>
            </div>
            <DialogTitle className="text-center text-2xl">Nueva Contraseña Generada</DialogTitle>
            <DialogDescription className="text-center text-base pt-2">
              Se ha generado una nueva contraseña temporal para el cliente.
            </DialogDescription>
          </DialogHeader>
          {selectedClientForPassword && (
            <div className="space-y-4 mt-4">
              <div className="p-4 bg-muted rounded-lg space-y-3">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Cliente</p>
                    <p className="font-medium">{selectedClientForPassword.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Correo electrónico</p>
                    <p className="font-medium">{selectedClientForPassword.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Key className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Contraseña temporal</p>
                    <p className="font-mono font-bold text-lg">{newTempPassword}</p>
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                Asegúrate de enviar esta contraseña al cliente de forma segura.
              </p>
            </div>
          )}
          <Button onClick={() => setShowPasswordModal(false)} className="w-full mt-4">
            Entendido
          </Button>
        </DialogContent>
      </Dialog>

      <Dialog open={showApprovalModal} onOpenChange={setShowApprovalModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-emerald-600" />
              </div>
            </div>
            <DialogTitle className="text-center text-2xl">¡Solicitud Aprobada!</DialogTitle>
            <DialogDescription className="text-center text-base pt-2">
              La solicitud ha sido aprobada exitosamente. Aquí están los datos de acceso:
            </DialogDescription>
          </DialogHeader>
          {approvedRequestData && (
            <div className="space-y-4 mt-4">
              <div className="p-4 bg-muted rounded-lg space-y-3">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Nombre</p>
                    <p className="font-medium">{approvedRequestData.nombre}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Correo electrónico</p>
                    <p className="font-medium">{approvedRequestData.correo}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Key className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Contraseña temporal</p>
                    <p className="font-mono font-bold text-lg">{approvedRequestData.password}</p>
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                Asegúrate de enviar estos datos al usuario de forma segura.
              </p>
            </div>
          )}
          <Button onClick={() => setShowApprovalModal(false)} className="w-full mt-4">
            Entendido
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default function AdminPage() {
  return (
    <ProtectedRoute allowedUserType="admin">
      <AdminContent />
    </ProtectedRoute>
  )
}
