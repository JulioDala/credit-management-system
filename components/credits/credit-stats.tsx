"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CreditCard, TrendingUp, Clock, AlertTriangle } from "lucide-react"

const stats = [
  {
    title: "Operações Ativas",
    value: "89",
    description: "Créditos em andamento",
    icon: CreditCard,
    color: "text-blue-600",
    trend: "+12%",
    trendUp: true,
  },
  {
    title: "Valor Total em Carteira",
    value: "45.2M Kz",
    description: "Montante total cedido",
    icon: TrendingUp,
    color: "text-green-600",
    trend: "+18%",
    trendUp: true,
  },
  {
    title: "Operações Vencendo",
    value: "23",
    description: "Próximos 30 dias",
    icon: Clock,
    color: "text-orange-600",
    trend: "+5%",
    trendUp: true,
  },
  {
    title: "Operações em Atraso",
    value: "12",
    description: "Requer atenção",
    icon: AlertTriangle,
    color: "text-red-600",
    trend: "-8%",
    trendUp: false,
  },
]

export function CreditStats() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-card-foreground">{stat.title}</CardTitle>
            <stat.icon className={`h-5 w-5 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">{stat.value}</div>
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">{stat.description}</p>
              <span className={`text-xs ${stat.trendUp ? "text-green-600" : "text-red-600"}`}>{stat.trend}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
