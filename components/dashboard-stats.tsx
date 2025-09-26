"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Users, CreditCard, Banknote, AlertTriangle } from "lucide-react"

const stats = [
  {
    title: "Total de Clientes",
    value: "1,247",
    change: "+12%",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    title: "Créditos Ativos",
    value: "89",
    change: "+5%",
    changeType: "positive" as const,
    icon: CreditCard,
  },
  {
    title: "Valor em Carteira",
    value: "45.2M Kz",
    change: "+18%",
    changeType: "positive" as const,
    icon: Banknote,
  },
  {
    title: "Pagamentos em Atraso",
    value: "12",
    change: "-3%",
    changeType: "negative" as const,
    icon: AlertTriangle,
  },
]

export function DashboardStats() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-card-foreground">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">{stat.value}</div>
            <div className="flex items-center space-x-1 text-xs">
              {stat.changeType === "positive" ? (
                <TrendingUp className="h-3 w-3 text-green-500" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-500" />
              )}
              <span className={stat.changeType === "positive" ? "text-green-500" : "text-red-500"}>{stat.change}</span>
              <span className="text-muted-foreground">vs mês anterior</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
