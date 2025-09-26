"use client"

import {
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts"

const monthlyData = [
  { month: "Jan", receita: 3200000, creditos: 45, pagamentos: 38 },
  { month: "Fev", receita: 3800000, creditos: 52, pagamentos: 47 },
  { month: "Mar", receita: 4100000, creditos: 58, pagamentos: 51 },
  { month: "Abr", receita: 3900000, creditos: 49, pagamentos: 45 },
  { month: "Mai", receita: 4500000, creditos: 63, pagamentos: 58 },
  { month: "Jun", receita: 4200000, creditos: 56, pagamentos: 52 },
]

export function ReportsCharts() {
  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-medium mb-4">Receita Mensal (AOA)</h4>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip
              formatter={(value: number) => [
                new Intl.NumberFormat("pt-AO", {
                  style: "currency",
                  currency: "AOA",
                }).format(value),
                "Receita",
              ]}
            />
            <Line type="monotone" dataKey="receita" stroke="#0891b2" strokeWidth={2} dot={{ fill: "#0891b2" }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-4">Créditos vs Pagamentos</h4>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="creditos" fill="#0891b2" name="Créditos Concedidos" />
            <Bar dataKey="pagamentos" fill="#059669" name="Pagamentos Recebidos" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
