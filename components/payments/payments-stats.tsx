"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Banknote, TrendingUp, Clock, CheckCircle } from "lucide-react"

const stats = [
  {
    title: "Pagamentos Hoje",
    value: "15",
    amount: "3.2M Kz",
    description: "Recebidos hoje",
    icon: Banknote,
    color: "text-green-600",
    trend: "+8%",
    trendUp: true,
  },
  {
    title: "Total do Mês",
    value: "342",
    amount: "28.5M Kz",
    description: "Setembro 2024",
    icon: TrendingUp,
    color: "text-blue-600",
    trend: "+15%",
    trendUp: true,
  },
  {
    title: "Pagamentos Pendentes",
    value: "23",
    amount: "4.8M Kz",
    description: "Aguardando confirmação",
    icon: Clock,
    color: "text-orange-600",
    trend: "+3%",
    trendUp: true,
  },
  {
    title: "Taxa de Confirmação",
    value: "94.2%",
    amount: "",
    description: "Últimos 30 dias",
    icon: CheckCircle,
    color: "text-green-600",
    trend: "+2%",
    trendUp: true,
  },
]

export function PaymentsStats() {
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
            {stat.amount && <div className="text-sm font-medium text-muted-foreground">{stat.amount}</div>}
            <div className="flex items-center justify-between mt-1">
              <p className="text-xs text-muted-foreground">{stat.description}</p>
              <span className={`text-xs ${stat.trendUp ? "text-green-600" : "text-red-600"}`}>{stat.trend}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
