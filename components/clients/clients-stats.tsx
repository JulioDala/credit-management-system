"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, UserCheck, UserX, AlertTriangle } from "lucide-react"

const stats = [
  {
    title: "Total de Clientes",
    value: "1,247",
    description: "Clientes cadastrados",
    icon: Users,
    color: "text-blue-600",
  },
  {
    title: "Clientes Ativos",
    value: "1,089",
    description: "87% do total",
    icon: UserCheck,
    color: "text-green-600",
  },
  {
    title: "Clientes Inativos",
    value: "146",
    description: "12% do total",
    icon: UserX,
    color: "text-gray-600",
  },
  {
    title: "Em Dívida",
    value: "12",
    description: "1% do total",
    icon: AlertTriangle,
    color: "text-red-600",
  },
]

export function ClientsStats() {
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
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
