"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { TrendingUp, Package, Plus, Search, Settings, AlertTriangle } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type Product = {
  id: string
  name: string
  price: number
  priceWithIVA: number
  stock: number
  margin: string
  type: "fixed" | "variable"
  basePrice?: number
  profitPercentage?: number
  mainCategory: string
  subCategory: string
  unit: "Unidad" | "Gramos" | "ml"
  unitValue?: number
}

const PRODUCT_CATEGORIES = {
  "Abarrotes y Alimentación": [
    "Granos y Cereales",
    "Aceites y Condimentos",
    "Harinas y Derivados",
    "Enlatados y conservas",
    "Otros Basicos",
  ],
  "Lacteos y Refrigerados": ["Lácteos", "Embutidos y Carnes Frías", "Huevos", "Postres y Comidas Preparadas"],
  "Productos de limpieza y hogar": ["Lavanderia", "Limpieza General", "Articulos Basicos"],
  Bebidas: ["No Alcohólicas", "Alcohólicas"],
  "Snacks y Confiteria": ["Snacks Salados", "Confitería/Dulces", "Panadería/Dulcería"],
  "Higiene y Cuidado Personal": ["Cuidado Corporal", "Higiene Bucal", "Articulos Femeninos", "Cuidado para bebes"],
  "Frutas y Verduras": ["Frutas y verduras"],
  Otros: ["Farmacia Basica", "Mascotas", "Artículos varios"],
}

export function Products() {
  const [products, setProducts] = useState<Product[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [stockFilter, setStockFilter] = useState<"all" | "in-stock" | "low-stock" | "no-stock">("all")
  const [stockLimits, setStockLimits] = useState({ minInStock: 16, maxLowStock: 15, minLowStock: 1 })
  const [showStockLimitsModal, setShowStockLimitsModal] = useState(false)

  const [open, setOpen] = useState(false)
  const [productType, setProductType] = useState<"fixed" | "variable">("fixed")
  const [name, setName] = useState("")
  const [fixedPrice, setFixedPrice] = useState("")
  const [basePrice, setBasePrice] = useState("")
  const [profitPercentage, setProfitPercentage] = useState("")
  const [finalPrice, setFinalPrice] = useState(0)
  const [stock, setStock] = useState("")
  const [unit, setUnit] = useState<"Unidad" | "Gramos" | "ml">("Unidad")
  const [unitValue, setUnitValue] = useState("")

  const [mainCategory, setMainCategory] = useState("")
  const [subCategory, setSubCategory] = useState("")
  const [selectedMainCategory, setSelectedMainCategory] = useState<string>("")

  useEffect(() => {
    const savedProducts = localStorage.getItem("products")
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts))
    }
  }, [])

  useEffect(() => {
    if (products.length >= 0) {
      localStorage.setItem("products", JSON.stringify(products))
    }
  }, [products])

  useEffect(() => {
    if (productType === "variable" && basePrice && profitPercentage) {
      const base = Number.parseFloat(basePrice) || 0
      const profit = Number.parseFloat(profitPercentage) || 0
      const calculated = base * (1 + profit / 100)
      setFinalPrice(calculated)
    }
  }, [basePrice, profitPercentage, productType])

  const handleAddProduct = () => {
    if (!name || !mainCategory || !subCategory) return

    let priceNum = 0

    if (productType === "fixed") {
      priceNum = Number.parseFloat(fixedPrice) || 0
    } else {
      priceNum = finalPrice
    }

    const priceWithIVA = Math.round(priceNum * 1.19)

    const newProduct: Product = {
      id: Date.now().toString(),
      name,
      price: priceNum,
      priceWithIVA,
      stock: Number.parseInt(stock) || 0,
      margin: productType === "variable" ? `${profitPercentage}%` : "0%",
      type: productType,
      mainCategory,
      subCategory,
      unit,
      unitValue: unit !== "Unidad" ? Number.parseFloat(unitValue) || 0 : undefined,
    }

    if (productType === "variable") {
      newProduct.basePrice = Number.parseFloat(basePrice) || 0
      newProduct.profitPercentage = Number.parseFloat(profitPercentage) || 0
    }

    setProducts([...products, newProduct])
    setOpen(false)
    // Reset form
    setName("")
    setFixedPrice("")
    setBasePrice("")
    setProfitPercentage("")
    setFinalPrice(0)
    setStock("")
    setProductType("fixed")
    setMainCategory("")
    setSubCategory("")
    setSelectedMainCategory("")
    setUnit("Unidad")
    setUnitValue("")
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())

    let matchesStock = true
    if (stockFilter === "in-stock") {
      matchesStock = product.stock >= stockLimits.minInStock
    } else if (stockFilter === "low-stock") {
      matchesStock = product.stock >= stockLimits.minLowStock && product.stock <= stockLimits.maxLowStock
    } else if (stockFilter === "no-stock") {
      matchesStock = product.stock === 0
    }

    return matchesSearch && matchesStock
  })

  const groupedProducts = filteredProducts.reduce(
    (acc, product) => {
      if (!acc[product.mainCategory]) {
        acc[product.mainCategory] = []
      }
      acc[product.mainCategory].push(product)
      return acc
    },
    {} as Record<string, Product[]>,
  )

  const stockFilterCounts = {
    all: products.length,
    inStock: products.filter((p) => p.stock >= stockLimits.minInStock).length,
    lowStock: products.filter((p) => p.stock >= stockLimits.minLowStock && p.stock <= stockLimits.maxLowStock).length,
    noStock: products.filter((p) => p.stock === 0).length,
  }

  const categoryCounts = Object.keys(PRODUCT_CATEGORIES).reduce(
    (acc, cat) => {
      acc[cat] = products.filter((p) => p.mainCategory === cat).length
      return acc
    },
    {} as Record<string, number>,
  )

  const formatUnitDisplay = (product: Product) => {
    if (product.unit === "Unidad") return "unidades"
    if (product.unit === "Gramos" && product.unitValue && product.unitValue >= 1000) {
      return `${(product.unitValue / 1000).toFixed(2)} Kilogramo${product.unitValue >= 2000 ? "s" : ""}`
    }
    return `${product.unitValue} ${product.unit}`
  }

  const ProductCard = ({ product }: { product: Product }) => {
    const marginValue = Number.parseInt(product.margin)
    const isLowMargin = marginValue < 20
    const isLowStock = product.stock >= stockLimits.minLowStock && product.stock <= stockLimits.maxLowStock
    const isNoStock = product.stock === 0

    return (
      <Card className={`p-4 ${isLowMargin ? "border-warning bg-warning/5" : ""}`}>
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-balance">{product.name}</h3>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${product.type === "fixed" ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700"}`}
                >
                  {product.type === "fixed" ? "Fijo" : "Variable"}
                </span>
                {isLowStock && <AlertTriangle className="w-4 h-4 text-warning" />}
              </div>
              <p className="text-xs text-muted-foreground mt-1">{product.subCategory}</p>
              <div className="flex items-center gap-2 mt-1">
                <Package className="w-3 h-3 text-muted-foreground" />
                <p
                  className={`text-xs ${isNoStock ? "text-red-600 font-semibold" : isLowStock ? "text-warning font-semibold" : "text-muted-foreground"}`}
                >
                  Stock: {product.stock} {product.unit === "Unidad" ? "unidades" : formatUnitDisplay(product)}
                </p>
              </div>
              {product.type === "variable" && product.basePrice && product.profitPercentage && (
                <p className="text-xs text-muted-foreground mt-1">
                  Base: ${product.basePrice.toLocaleString("es-CL")} + {product.profitPercentage}% ganancia
                </p>
              )}
            </div>
            <div
              className={`px-2 py-1 rounded-full text-xs font-medium ${
                isLowMargin ? "bg-warning/20 text-warning" : "bg-success/20 text-success"
              }`}
            >
              <TrendingUp className="w-3 h-3 inline mr-1" />
              {product.margin}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Precio</p>
              <p className="font-semibold">${product.price.toLocaleString("es-CL")}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Precio con IVA</p>
              <p className="font-semibold text-success">${product.priceWithIVA.toLocaleString("es-CL")}</p>
            </div>
          </div>

          {isLowMargin && (
            <div className="text-xs text-warning bg-warning/10 p-2 rounded">
              ⚠️ Margen bajo. Considera ajustar el precio
            </div>
          )}
        </div>
      </Card>
    )
  }

  return (
    <div className="px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Productos</h1>
          <p className="text-sm text-muted-foreground">Gestiona tu inventario</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={showStockLimitsModal} onOpenChange={setShowStockLimitsModal}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Límites de Stock
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Configurar Límites de Stock</DialogTitle>
                <DialogDescription>Define los límites para clasificar el stock de productos</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Límite mínimo para productos con stock</Label>
                  <Input
                    type="number"
                    value={stockLimits.minInStock}
                    onChange={(e) =>
                      setStockLimits({ ...stockLimits, minInStock: Number.parseInt(e.target.value) || 16 })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Límite máximo para productos con poco stock</Label>
                  <Input
                    type="number"
                    value={stockLimits.maxLowStock}
                    onChange={(e) =>
                      setStockLimits({ ...stockLimits, maxLowStock: Number.parseInt(e.target.value) || 15 })
                    }
                  />
                  <p className="text-xs text-muted-foreground">Depende del límite mínimo para productos con stock</p>
                </div>
                <div className="space-y-2">
                  <Label>Límite mínimo para productos con poco stock</Label>
                  <Input type="number" value={1} disabled />
                  <p className="text-xs text-muted-foreground">Este valor siempre es 1</p>
                </div>
                <Button onClick={() => setShowStockLimitsModal(false)} className="w-full">
                  Guardar
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Agregar
              </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Agregar Producto</DialogTitle>
                <DialogDescription>Añade un producto con precio fijo o variable</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="mainCategory">Categoría Principal</Label>
                  <Select
                    value={selectedMainCategory}
                    onValueChange={(value) => {
                      setSelectedMainCategory(value)
                      setMainCategory(value)
                      setSubCategory("")
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona una categoría" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(PRODUCT_CATEGORIES).map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedMainCategory && (
                  <div className="space-y-2">
                    <Label htmlFor="subCategory">Subcategoría</Label>
                    <Select value={subCategory} onValueChange={setSubCategory}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona una subcategoría" />
                      </SelectTrigger>
                      <SelectContent>
                        {PRODUCT_CATEGORIES[selectedMainCategory as keyof typeof PRODUCT_CATEGORIES].map((subCat) => (
                          <SelectItem key={subCat} value={subCat}>
                            {subCat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="name">Nombre del Producto</Label>
                  <Input
                    id="name"
                    placeholder="Ej: Café Premium"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="space-y-3">
                  <Label>Tipo de Precio</Label>
                  <RadioGroup
                    value={productType}
                    onValueChange={(value: "fixed" | "variable") => setProductType(value)}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="fixed" id="fixed-price" />
                      <Label htmlFor="fixed-price" className="font-normal cursor-pointer">
                        Fijo - Precio constante
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="variable" id="variable-price" />
                      <Label htmlFor="variable-price" className="font-normal cursor-pointer">
                        Variable - Precio base + porcentaje de ganancia
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {productType === "fixed" ? (
                  <div className="space-y-2">
                    <Label htmlFor="price">Precio de Venta</Label>
                    <Input
                      id="price"
                      type="number"
                      placeholder="0"
                      value={fixedPrice}
                      onChange={(e) => setFixedPrice(e.target.value)}
                    />
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label htmlFor="base-price">Precio Base</Label>
                      <Input
                        id="base-price"
                        type="number"
                        placeholder="0"
                        value={basePrice}
                        onChange={(e) => setBasePrice(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="profit">Porcentaje de ganancia (%)</Label>
                      <Input
                        id="profit"
                        type="number"
                        placeholder="0"
                        value={profitPercentage}
                        onChange={(e) => setProfitPercentage(e.target.value)}
                      />
                    </div>
                    {basePrice && profitPercentage && (
                      <div className="space-y-2">
                        <Label htmlFor="final-price">Precio Final</Label>
                        <Input
                          id="final-price"
                          type="number"
                          value={finalPrice.toFixed(0)}
                          disabled
                          className="bg-muted"
                        />
                        <p className="text-xs text-muted-foreground">
                          Calculado automáticamente: ${finalPrice.toLocaleString("es-CL")}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="stock">Stock Inicial</Label>
                  <Input
                    id="stock"
                    type="number"
                    placeholder="0"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                  />
                </div>

                <div className="space-y-3">
                  <Label>Unidad, Peso o ml</Label>
                  <RadioGroup value={unit} onValueChange={(value: any) => setUnit(value)}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Unidad" id="unit-unidad" />
                      <Label htmlFor="unit-unidad" className="font-normal cursor-pointer">
                        Unidad
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Gramos" id="unit-g" />
                      <Label htmlFor="unit-g" className="font-normal cursor-pointer">
                        Gramos
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="ml" id="unit-ml" />
                      <Label htmlFor="unit-ml" className="font-normal cursor-pointer">
                        ml
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {unit !== "Unidad" && (
                  <div className="space-y-2">
                    <Label htmlFor="unit-value">{unit}</Label>
                    <Input
                      id="unit-value"
                      type="number"
                      placeholder={`Ingrese ${unit.toLowerCase()}`}
                      value={unitValue}
                      onChange={(e) => setUnitValue(e.target.value)}
                    />
                  </div>
                )}

                <Button onClick={handleAddProduct} className="w-full">
                  Agregar Producto
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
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
            Todos ({stockFilterCounts.all})
          </Button>
          <Button
            variant={stockFilter === "in-stock" ? "default" : "outline"}
            size="sm"
            onClick={() => setStockFilter("in-stock")}
          >
            Productos en Stock ({stockFilterCounts.inStock})
          </Button>
          <Button
            variant={stockFilter === "low-stock" ? "default" : "outline"}
            size="sm"
            onClick={() => setStockFilter("low-stock")}
          >
            Productos con Poco Stock ({stockFilterCounts.lowStock})
          </Button>
          <Button
            variant={stockFilter === "no-stock" ? "default" : "outline"}
            size="sm"
            onClick={() => setStockFilter("no-stock")}
          >
            Productos sin Stock ({stockFilterCounts.noStock})
          </Button>
        </div>
      </div>

      <Tabs defaultValue={Object.keys(PRODUCT_CATEGORIES)[0]} className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8">
          {Object.keys(PRODUCT_CATEGORIES).map((cat) => (
            <TabsTrigger key={cat} value={cat} className="text-xs">
              {cat.split(" ")[0]} ({categoryCounts[cat] || 0})
            </TabsTrigger>
          ))}
        </TabsList>

        {Object.keys(PRODUCT_CATEGORIES).map((cat) => (
          <TabsContent key={cat} value={cat} className="mt-6">
            <div className="space-y-3">
              <h2 className="text-lg font-semibold">{cat}</h2>
              {groupedProducts[cat] && groupedProducts[cat].length > 0 ? (
                groupedProducts[cat].map((product) => <ProductCard key={product.id} product={product} />)
              ) : (
                <Card className="p-8 text-center">
                  <p className="text-muted-foreground">No hay productos en esta categoría</p>
                </Card>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
