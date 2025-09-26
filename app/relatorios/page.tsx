import { Suspense } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { ReportsStats } from "@/components/reports/reports-stats"
import { ReportsFilters } from "@/components/reports/reports-filters"
import { ReportsCharts } from "@/components/reports/reports-charts"
import { ReportsTable } from "@/components/reports/reports-table"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Download, TrendingUp, BarChart3 } from "lucide-react"

export default function RelatoriosPage() {
  return (
    <div className="flex h-screen bg-background">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background p-6">
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Relatórios</h1>
                <p className="text-muted-foreground">
                  Análise detalhada de operações, pagamentos e performance financeira
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Exportar PDF
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Exportar Excel
                </Button>
              </div>
            </div>

            {/* Stats */}
            <Suspense fallback={<div>Carregando estatísticas...</div>}>
              <ReportsStats />
            </Suspense>

            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5" />
                  <span>Filtros de Relatório</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ReportsFilters />
              </CardContent>
            </Card>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5" />
                    <span>Análise Financeira</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ReportsCharts />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="w-5 h-5" />
                    <span>Resumo Executivo</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-cyan-50 rounded-lg">
                      <p className="text-2xl font-bold text-cyan-600">98.5%</p>
                      <p className="text-sm text-muted-foreground">Taxa de Recuperação</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">15 dias</p>
                      <p className="text-sm text-muted-foreground">Tempo Médio de Cobrança</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Créditos Ativos</span>
                      <span className="text-sm font-medium">847</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Em Atraso</span>
                      <span className="text-sm font-medium text-red-600">23</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Quitados no Mês</span>
                      <span className="text-sm font-medium text-green-600">156</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Reports Table */}
            <Card>
              <CardHeader>
                <CardTitle>Histórico Detalhado</CardTitle>
              </CardHeader>
              <CardContent>
                <ReportsTable />
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
