import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardStats } from "@/components/dashboard-stats"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, FileText, Users, CreditCard, TrendingUp, AlertTriangle, Calendar, DollarSign } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-background">
      <DashboardSidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-6 border border-primary/20">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold text-foreground">Bem-vindo de volta, Júlio!</h1>
                  <p className="text-muted-foreground text-lg">
                    Aqui está um resumo das suas operações de crédito hoje
                  </p>
                  <div className="flex items-center space-x-4 mt-4">
                    <div className="flex items-center space-x-2 text-sm">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-muted-foreground">Sistema operacional</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">22 de Setembro, 2025</span>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-3">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg">
                    <Plus className="w-4 h-4 mr-2" />
                    Nova Operação
                  </Button>
                  <Button variant="outline" className="border-primary/20 hover:bg-primary/5 bg-transparent">
                    <FileText className="w-4 h-4 mr-2" />
                    Relatórios
                  </Button>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <DashboardStats />

            <div className="grid gap-6 lg:grid-cols-3">
              {/* Quick Actions - Now more prominent */}
              <Card className="lg:col-span-1 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                <CardHeader className="pb-3">
                  <CardTitle className="text-card-foreground flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-primary" />
                    Ações Rápidas
                  </CardTitle>
                  <CardDescription>Acesso direto às funcionalidades principais</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-start bg-background/50 hover:bg-primary/10 border-primary/20"
                  >
                    <Users className="w-4 h-4 mr-3 text-primary" />
                    Cadastrar Cliente
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start bg-background/50 hover:bg-primary/10 border-primary/20"
                  >
                    <CreditCard className="w-4 h-4 mr-3 text-primary" />
                    Nova Operação
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start bg-background/50 hover:bg-primary/10 border-primary/20"
                  >
                    <DollarSign className="w-4 h-4 mr-3 text-primary" />
                    Registrar Pagamento
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start bg-background/50 hover:bg-primary/10 border-primary/20"
                  >
                    <FileText className="w-4 h-4 mr-3 text-primary" />
                    Gerar Relatório
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Activity - Enhanced */}
              <Card className="lg:col-span-2">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-card-foreground">Atividade Recente</CardTitle>
                      <CardDescription>Últimas movimentações do sistema</CardDescription>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                      Ver todas
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-4 p-3 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-green-800 dark:text-green-200">Pagamento Recebido</p>
                          <span className="text-xs text-green-600 dark:text-green-400">há 2 horas</span>
                        </div>
                        <p className="text-sm text-green-700 dark:text-green-300">João Silva pagou 150.000 Kz</p>
                        <p className="text-xs text-green-600 dark:text-green-400 mt-1">Operação #1234 • Parcela 3/12</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-blue-800 dark:text-blue-200">Cliente Cadastrado</p>
                          <span className="text-xs text-blue-600 dark:text-blue-400">há 4 horas</span>
                        </div>
                        <p className="text-sm text-blue-700 dark:text-blue-300">
                          Maria Santos foi adicionada ao sistema
                        </p>
                        <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                          Documentação completa • Pessoa Física
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 p-3 rounded-lg bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-orange-800 dark:text-orange-200">Crédito Aprovado</p>
                          <span className="text-xs text-orange-600 dark:text-orange-400">há 6 horas</span>
                        </div>
                        <p className="text-sm text-orange-700 dark:text-orange-300">
                          Pedro Costa • 800.000 Kz aprovados
                        </p>
                        <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">
                          Taxa: 2.5% • Prazo: 24 meses
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 p-3 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-red-800 dark:text-red-200 flex items-center">
                            <AlertTriangle className="w-3 h-3 mr-1" />
                            Pagamento em Atraso
                          </p>
                          <span className="text-xs text-red-600 dark:text-red-400">há 1 dia</span>
                        </div>
                        <p className="text-sm text-red-700 dark:text-red-300">Ana Ferreira • Vencimento: 20/09</p>
                        <p className="text-xs text-red-600 dark:text-red-400 mt-1">Valor: 75.000 Kz • Operação #5678</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
