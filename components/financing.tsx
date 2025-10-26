import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, Calendar, DollarSign } from "lucide-react"

export function Financing() {
  const opportunities = [
    {
      id: "1",
      name: "Capital Semilla Emprende",
      organization: "SERCOTEC",
      amount: "5.000.000",
      deadline: "30 Oct 2025",
      aiRecommended: true,
      description: "Financiamiento para emprendedores en etapa inicial",
    },
    {
      id: "2",
      name: "Crédito FOGAPE",
      organization: "Banco Estado",
      amount: "10.000.000",
      deadline: "15 Nov 2025",
      aiRecommended: true,
      description: "Crédito con garantía estatal para capital de trabajo",
    },
    {
      id: "3",
      name: "Fondo de Innovación",
      organization: "CORFO",
      amount: "8.000.000",
      deadline: "20 Dic 2025",
      aiRecommended: false,
      description: "Apoyo para proyectos innovadores y tecnológicos",
    },
  ]

  return (
    <div className="px-4 py-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-balance">Oportunidades de Financiamiento</h1>
        <p className="text-sm text-muted-foreground mt-1">Encuentra el apoyo perfecto para tu negocio</p>
      </div>

      {/* AI Recommendation Banner */}
      <Card className="p-4 bg-success/10 border-success/20">
        <div className="flex gap-3">
          <div className="flex-shrink-0">
            <Sparkles className="w-6 h-6 text-success" />
          </div>
          <div>
            <h3 className="font-semibold">Recomendados por tu Tutor IA</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Basado en el análisis de tu negocio, estas son las mejores opciones
            </p>
          </div>
        </div>
      </Card>

      {/* Opportunities List */}
      <div className="space-y-4">
        {opportunities.map((opportunity) => (
          <Card key={opportunity.id} className="p-5 space-y-4">
            {/* Header */}
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-lg text-balance">{opportunity.name}</h3>
                {opportunity.aiRecommended && (
                  <div className="flex-shrink-0 bg-success/10 text-success px-2 py-1 rounded-full">
                    <Sparkles className="w-4 h-4" />
                  </div>
                )}
              </div>
              <p className="text-sm font-medium text-muted-foreground">{opportunity.organization}</p>
            </div>

            {/* AI Recommendation */}
            {opportunity.aiRecommended && (
              <div className="bg-success/5 border border-success/20 rounded-lg p-3">
                <p className="text-sm font-medium text-success">✨ Tu Tutor IA cree que es perfecto para ti</p>
              </div>
            )}

            {/* Description */}
            <p className="text-sm text-muted-foreground">{opportunity.description}</p>

            {/* Details */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 text-sm">
                <DollarSign className="w-4 h-4 text-success" />
                <div>
                  <div className="text-xs text-muted-foreground">Monto</div>
                  <div className="font-semibold">${opportunity.amount}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="text-xs text-muted-foreground">Cierre</div>
                  <div className="font-semibold">{opportunity.deadline}</div>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <Button className="w-full bg-primary hover:bg-primary/90">Ver Detalles</Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
