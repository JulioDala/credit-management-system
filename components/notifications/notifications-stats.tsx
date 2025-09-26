"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bell, Send, CheckCircle, AlertTriangle } from "lucide-react"

const stats = [
  {
    title: "Notificações Hoje",
    value: "47",
    description: "Enviadas hoje",
    icon: Bell,
    color: "text-blue-600",
    trend: "+12%",
    trendUp: true,
  },
  {
    title: "Taxa de Entrega",
    value: "96.8%",
    description: "Últimos 30 dias",
    icon: Send,
    color: "text-green-600",
    trend: "+2%",
    trendUp: true,
  },
  {
    title: "Notificações Entregues",
    value: "1,234",
    description: "Este mês",
    icon: CheckCircle,
    color: "text-green-600",
    trend: "+18%",
    trendUp: true,
  },
  {
    title: "Falhas de Entrega",
    value: "23",
    description: "Requer atenção",
    icon: AlertTriangle,
    color: "text-red-600",
    trend: "-5%",
    trendUp: false,
  },
]

export function NotificationsStats() {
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
