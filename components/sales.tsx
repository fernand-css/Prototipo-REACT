"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Camera, Plus, Minus, ShoppingCart, Trash2, Receipt, AlertTriangle, Search, FileText } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface Product {
  id: string
  name: string
  price: number
  priceWithIVA: number
  stock: number
  unit: string
  mainCategory: string
}

interface SaleLog {
  id: string
  receiptNumber: string
  date: string
  dateObj: Date
  items: Array<{
    name: string
    quantity: number
    unitPrice: number
    total: number
  }>
  subtotal: number
  iva: number
  total: number
}

export function Sales() {
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<Record<string, number>>({})
  const [showReceipt, setShowReceipt] = useState(false)
  const [receiptData, setReceiptData] = useState<any>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [stockFilter, setStockFilter] = useState<"all" | "in-stock" | "low-stock">("all")

  const [salesLogs, setSalesLogs] = useState<SaleLog[]>([])
  const [showSalesLogs, setShowSalesLogs] = useState(false)
  const [selectedLog, setSelectedLog] = useState<SaleLog | null>(null)
  const [logFilter, setLogFilter] = useState<"all" | "day" | "week" | "month" | "year" | "custom">("all")
  const [logSearchQuery, setLogSearchQuery] = useState("")
  const [customDate, setCustomDate] = useState("")

  useEffect(() => {
    const savedProducts = localStorage.getItem("products")
    if (savedProducts) {
      const parsedProducts = JSON.parse(savedProducts)
      const availableProducts = parsedProducts.filter((p: any) => p.stock > 0)
      setProducts(availableProducts)
    }

    const savedLogs = localStorage.getItem("salesLogs")
    if (savedLogs) {
      const parsedLogs = JSON.parse(savedLogs)
      setSalesLogs(parsedLogs.map((log: any) => ({ ...log, dateObj: new Date(log.dateObj) })))
    }
  }, [])

  useEffect(() => {
    const handleStorageChange = () => {
      const savedProducts = localStorage.getItem("products")
      if (savedProducts) {
        const parsedProducts = JSON.parse(savedProducts)
        const availableProducts = parsedProducts.filter((p: any) => p.stock > 0)
        setProducts(availableProducts)
      }
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const addToCart = (productId: string) => {
    const product = products.find((p) => p.id === productId)
    if (!product) return

    const currentQuantity = cart[productId] || 0
    if (currentQuantity < product.stock) {
      setCart((prev) => ({
        ...prev,
        [productId]: currentQuantity + 1,
      }))
    }
  }

  const removeFromCart = (productId: string) => {
    setCart((prev) => {
      const newCart = { ...prev }
      if (newCart[productId] > 1) {
        newCart[productId]--
      } else {
        delete newCart[productId]
      }
      return newCart
    })
  }

  const clearCart = () => {
    setCart({})
  }

  const cartItems = products.filter((p) => cart[p.id] > 0)
  const subtotal = products.reduce((sum, product) => {
    return sum + product.price * (cart[product.id] || 0)
  }, 0)

  const iva = Math.round(subtotal * 0.19)
  const total = subtotal + iva

  const handleFinalizeSale = () => {
    if (total > 0) {
      const now = new Date()
      const receiptNumber = `${Date.now()}`.slice(-8)

      const receipt = {
        id: Date.now().toString(),
        receiptNumber,
        date: now.toLocaleString("es-CL", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        dateObj: now,
        items: cartItems.map((p) => ({
          name: p.name,
          quantity: cart[p.id],
          unitPrice: p.price,
          total: p.price * cart[p.id],
        })),
        subtotal,
        iva,
        total,
      }

      setReceiptData(receipt)
      setShowReceipt(true)

      const updatedLogs = [...salesLogs, receipt]
      setSalesLogs(updatedLogs)
      localStorage.setItem("salesLogs", JSON.stringify(updatedLogs))

      const savedProducts = localStorage.getItem("products")
      if (savedProducts) {
        const parsedProducts = JSON.parse(savedProducts)
        const updatedProducts = parsedProducts.map((p: any) => {
          if (cart[p.id]) {
            return { ...p, stock: p.stock - cart[p.id] }
          }
          return p
        })
        localStorage.setItem("products", JSON.stringify(updatedProducts))
        const availableProducts = updatedProducts.filter((p: any) => p.stock > 0)
        setProducts(availableProducts)
      }

      setCart({})
    }
  }

  const isLowStock = (product: Product) => {
    return product.stock >= 1 && product.stock <= 15
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === "all" || product.mainCategory === categoryFilter

    let matchesStock = true
    if (stockFilter === "in-stock") {
      matchesStock = product.stock > 15
    } else if (stockFilter === "low-stock") {
      matchesStock = product.stock >= 1 && product.stock <= 15
    }

    return matchesSearch && matchesCategory && matchesStock
  })

  const categories = Array.from(new Set(products.map((p) => p.mainCategory)))

  const filteredLogs = salesLogs.filter((log) => {
    const matchesSearch = log.receiptNumber.includes(logSearchQuery)

    if (!matchesSearch) return false

    const now = new Date()
    const logDate = new Date(log.dateObj)

    switch (logFilter) {
      case "day":
        return logDate.toDateString() === now.toDateString()
      case "week":
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        return logDate >= weekAgo
      case "month":
        return logDate.getMonth() === now.getMonth() && logDate.getFullYear() === now.getFullYear()
      case "year":
        return logDate.getFullYear() === now.getFullYear()
      case "custom":
        if (!customDate) return true
        return logDate.toDateString() === new Date(customDate).toDateString()
      default:
        return true
    }
  })

  return (
    <div className="px-6 py-8 h-full">
      <Tabs value={showSalesLogs ? "logs" : "sales"} onValueChange={(v) => setShowSalesLogs(v === "logs")}>
        <TabsList className="mb-6">
          <TabsTrigger value="sales">Ventas</TabsTrigger>
          <TabsTrigger value="logs">
            <FileText className="w-4 h-4 mr-2" />
            Ventas Logs
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sales">
          <div className="grid lg:grid-cols-[1fr,400px] gap-6 h-full">
            {/* Left Side - Products */}
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold">Registrar Venta</h1>
                  <p className="text-sm text-muted-foreground mt-1">Selecciona productos para agregar al carrito</p>
                </div>
                <button className="p-2 hover:bg-muted rounded-full transition-colors">
                  <Camera className="w-6 h-6 text-muted-foreground" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar productos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <div className="flex gap-2 flex-wrap">
                  <Button
                    variant={stockFilter === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setStockFilter("all")}
                  >
                    Todos
                  </Button>
                  <Button
                    variant={stockFilter === "in-stock" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setStockFilter("in-stock")}
                  >
                    En Stock
                  </Button>
                  <Button
                    variant={stockFilter === "low-stock" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setStockFilter("low-stock")}
                  >
                    Poco Stock
                  </Button>
                </div>

                <div className="flex gap-2 flex-wrap">
                  <Button
                    variant={categoryFilter === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCategoryFilter("all")}
                  >
                    Todas las categorías
                  </Button>
                  {categories.map((cat) => (
                    <Button
                      key={cat}
                      variant={categoryFilter === cat ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCategoryFilter(cat)}
                    >
                      {cat}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Product Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredProducts.map((product) => {
                  const quantity = cart[product.id] || 0
                  const lowStock = isLowStock(product)
                  return (
                    <Card
                      key={product.id}
                      className={`p-4 transition-all hover:shadow-md cursor-pointer ${
                        quantity > 0 ? "ring-2 ring-orange-500 bg-orange-50" : ""
                      }`}
                      onClick={() => addToCart(product.id)}
                    >
                      <div className="space-y-2">
                        <div className="aspect-square bg-gradient-to-br from-orange-100 to-amber-100 rounded-lg flex items-center justify-center mb-3 relative">
                          <span className="text-3xl">📦</span>
                          {lowStock && (
                            <div className="absolute top-1 right-1 bg-warning text-white rounded-full p-1">
                              <AlertTriangle className="w-3 h-3" />
                            </div>
                          )}
                        </div>
                        <h3 className="font-semibold text-sm text-balance">{product.name}</h3>
                        <p className="text-lg font-bold text-orange-600">${product.price.toLocaleString("es-CL")}</p>
                        <p className="text-xs text-muted-foreground">
                          Stock: {product.stock} {product.unit || "unidades"}
                        </p>
                        {quantity > 0 && (
                          <div className="flex items-center justify-center gap-2 pt-2">
                            <span className="text-xs font-semibold text-orange-600">En carrito: {quantity}</span>
                          </div>
                        )}
                      </div>
                    </Card>
                  )
                })}
                {filteredProducts.length === 0 && (
                  <div className="col-span-full text-center py-12">
                    <p className="text-muted-foreground">No hay productos disponibles</p>
                    <p className="text-xs text-muted-foreground mt-1">Agrega productos en la sección de Productos</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side - Shopping Cart */}
            <div className="lg:sticky lg:top-6 h-fit">
              <Card className="p-6 bg-gradient-to-br from-orange-50 to-amber-50 border-2 border-orange-200">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <ShoppingCart className="w-6 h-6 text-orange-600" />
                    <h2 className="text-xl font-bold">Carrito de Compra</h2>
                  </div>
                  {cartItems.length > 0 && (
                    <button
                      onClick={clearCart}
                      className="text-sm text-muted-foreground hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Cart Items */}
                <div className="space-y-3 mb-6 max-h-[400px] overflow-y-auto">
                  {cartItems.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-30" />
                      <p className="text-sm">Tu carrito está vacío</p>
                      <p className="text-xs mt-1">Selecciona productos para comenzar</p>
                    </div>
                  ) : (
                    cartItems.map((product) => (
                      <Card key={product.id} className="p-4 bg-white">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-sm">{product.name}</h3>
                            <p className="text-sm text-orange-600 font-semibold mt-1">
                              ${product.price.toLocaleString("es-CL")}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              onClick={() => removeFromCart(product.id)}
                              variant="outline"
                              size="sm"
                              className="h-8 w-8 p-0"
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <span className="font-bold text-sm w-6 text-center">{cart[product.id]}</span>
                            <Button
                              onClick={() => addToCart(product.id)}
                              variant="outline"
                              size="sm"
                              className="h-8 w-8 p-0"
                              disabled={cart[product.id] >= product.stock}
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                        <div className="mt-2 pt-2 border-t text-right">
                          <span className="text-sm font-semibold">
                            Subtotal: ${(product.price * cart[product.id]).toLocaleString("es-CL")}
                          </span>
                        </div>
                      </Card>
                    ))
                  )}
                </div>

                <div className="space-y-4 pt-4 border-t-2 border-orange-300">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal:</span>
                      <span className="font-semibold">${subtotal.toLocaleString("es-CL")}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">IVA (19%):</span>
                      <span className="font-semibold">${iva.toLocaleString("es-CL")}</span>
                    </div>
                    <div className="flex items-center justify-between text-lg pt-2 border-t">
                      <span className="font-semibold">Total:</span>
                      <span className="text-3xl font-bold text-orange-600">${total.toLocaleString("es-CL")}</span>
                    </div>
                  </div>

                  <Button
                    onClick={handleFinalizeSale}
                    disabled={total === 0}
                    className="w-full h-14 text-lg font-semibold bg-orange-600 hover:bg-orange-700 text-white"
                  >
                    Finalizar Venta
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="logs">
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold">Ventas Logs</h1>
              <p className="text-sm text-muted-foreground mt-1">Historial de ventas realizadas</p>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por N° de boleta..."
                  value={logSearchQuery}
                  onChange={(e) => setLogSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex gap-2 flex-wrap">
                <Button
                  variant={logFilter === "all" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setLogFilter("all")}
                >
                  Todas
                </Button>
                <Button
                  variant={logFilter === "day" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setLogFilter("day")}
                >
                  Venta del Día
                </Button>
                <Button
                  variant={logFilter === "week" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setLogFilter("week")}
                >
                  Ventas de la Semana
                </Button>
                <Button
                  variant={logFilter === "month" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setLogFilter("month")}
                >
                  Ventas del Mes
                </Button>
                <Button
                  variant={logFilter === "year" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setLogFilter("year")}
                >
                  Ventas del Año
                </Button>
                <Button
                  variant={logFilter === "custom" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setLogFilter("custom")}
                >
                  Personalizada
                </Button>
              </div>

              {logFilter === "custom" && (
                <Input
                  type="date"
                  value={customDate}
                  onChange={(e) => setCustomDate(e.target.value)}
                  className="max-w-xs"
                />
              )}
            </div>

            <div className="space-y-3">
              {filteredLogs.length === 0 ? (
                <Card className="p-12 text-center">
                  <Receipt className="w-12 h-12 mx-auto mb-3 opacity-30 text-muted-foreground" />
                  <p className="text-muted-foreground">No hay ventas registradas</p>
                </Card>
              ) : (
                filteredLogs.map((log) => (
                  <Card key={log.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <Receipt className="w-5 h-5 text-orange-600" />
                          <div>
                            <p className="font-semibold">N° {log.receiptNumber}</p>
                            <p className="text-xs text-muted-foreground">{log.date}</p>
                          </div>
                        </div>
                        <div className="mt-2 flex gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Subtotal: </span>
                            <span className="font-semibold">${log.subtotal.toLocaleString("es-CL")}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Total: </span>
                            <span className="font-semibold text-orange-600">${log.total.toLocaleString("es-CL")}</span>
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedLog(log)
                          setReceiptData(log)
                          setShowReceipt(true)
                        }}
                      >
                        Detalles
                      </Button>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Receipt className="w-5 h-5" />
              Boleta de Venta
            </DialogTitle>
          </DialogHeader>
          {receiptData && (
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
              <div className="text-center border-b pb-4">
                <h3 className="font-bold text-lg">MiniMarket Pro</h3>
                <p className="text-xs text-muted-foreground">RUT: 12.345.678-9</p>
                <p className="text-xs text-muted-foreground">Dirección: Av. Principal 123, Santiago</p>
                <p className="text-xs text-muted-foreground mt-2">BOLETA ELECTRÓNICA</p>
                <p className="text-xs font-semibold">N° {receiptData.receiptNumber}</p>
              </div>

              <div className="text-xs space-y-1">
                <p>
                  <span className="font-semibold">Fecha:</span> {receiptData.date}
                </p>
              </div>

              <div className="border-t border-b py-3 space-y-2">
                <div className="grid grid-cols-[2fr,1fr,1fr] gap-2 text-xs font-semibold border-b pb-1">
                  <span>Producto</span>
                  <span className="text-right">Cant.</span>
                  <span className="text-right">Total</span>
                </div>
                {receiptData.items.map((item: any, index: number) => (
                  <div key={index} className="grid grid-cols-[2fr,1fr,1fr] gap-2 text-xs">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-muted-foreground">${item.unitPrice.toLocaleString("es-CL")} c/u</p>
                    </div>
                    <span className="text-right">{item.quantity}</span>
                    <span className="text-right font-semibold">${item.total.toLocaleString("es-CL")}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-semibold">${receiptData.subtotal.toLocaleString("es-CL")}</span>
                </div>
                <div className="flex justify-between">
                  <span>IVA (19%):</span>
                  <span className="font-semibold">${receiptData.iva.toLocaleString("es-CL")}</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-2">
                  <span>TOTAL:</span>
                  <span className="text-orange-600">${receiptData.total.toLocaleString("es-CL")}</span>
                </div>
              </div>

              <div className="text-center text-xs text-muted-foreground pt-4 border-t">
                <p>Gracias por su compra</p>
                <p className="mt-1">Documento Tributario Electrónico SII</p>
              </div>
            </div>
          )}
          <Button onClick={() => setShowReceipt(false)} className="w-full mt-4">
            Cerrar
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  )
}
