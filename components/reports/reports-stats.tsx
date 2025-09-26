import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, Users, CreditCard, AlertTriangle } from "lucide-react"

export function ReportsStats() {
  const stats = [
    {
      title: "Receita Total",
      value: "AOA 45.2M",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      description: "vs. mês anterior",
    },
    {
      title: "Créditos Ativos",
      value: "847",
      change: "+8.2%",
      trend: "up",
      icon: CreditCard,
      description: "operações em andamento",
    },
    {
      title: "Taxa de Inadimplência",
      value: "2.7%",
      change: "-0.8%",
      trend: "down",
      icon: AlertTriangle,
      description: "redução significativa",
    },
    {
      title: "Clientes Ativos",
      value: "1,234",
      change: "+15.3%",
      trend: "up",
      icon: Users,
      description: "crescimento mensal",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        const isPositive = stat.trend === "up"
        const TrendIcon = isPositive ? TrendingUp : TrendingDown

        return (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                <TrendIcon className={`h-3 w-3 ${isPositive ? "text-green-600" : "text-red-600"}`} />
                <span className={isPositive ? "text-green-600" : "text-red-600"}>{stat.change}</span>
                <span>{stat.description}</span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
