"use client"

import { useState } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { NotificationsTable } from "@/components/notifications/notifications-table"
import { NotificationsStats } from "@/components/notifications/notifications-stats"
import { NotificationTemplates } from "@/components/notifications/notification-templates"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search, Filter, Send, Settings } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CreateNotificationModal } from "@/components/modals/create-notification-modal"

export default function NotificationsPage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  return (
    <div className="flex h-screen bg-background">
      <DashboardSidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Sistema de Notificações</h1>
                <p className="text-muted-foreground">Gestão de alertas e campanhas de comunicação</p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline">
                  <Settings className="w-4 h-4 mr-2" />
                  Configurações
                </Button>
                <Button variant="outline">
                  <Send className="w-4 h-4 mr-2" />
                  Enviar Campanha
                </Button>
                <Button 
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={() => setIsCreateModalOpen(true)}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Nova Notificação
                </Button>
              </div>
            </div>

            {/* Stats */}
            <NotificationsStats />

            <Tabs defaultValue="history" className="space-y-6">
              <TabsList>
                <TabsTrigger value="history">Histórico de Notificações</TabsTrigger>
                <TabsTrigger value="templates">Modelos de Notificação</TabsTrigger>
                <TabsTrigger value="campaigns">Campanhas Ativas</TabsTrigger>
              </TabsList>

              <TabsContent value="history" className="space-y-6">
                {/* Filters */}
                <div className="flex items-center space-x-4 bg-card p-4 rounded-lg border">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input placeholder="Pesquisar por cliente ou assunto..." className="pl-10" />
                  </div>
                  <Select>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Tipo de Notificação" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos os Tipos</SelectItem>
                      <SelectItem value="payment_reminder">Lembrete de Pagamento</SelectItem>
                      <SelectItem value="overdue_notice">Aviso de Atraso</SelectItem>
                      <SelectItem value="payment_confirmation">Confirmação de Pagamento</SelectItem>
                      <SelectItem value="credit_approval">Aprovação de Crédito</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos os Status</SelectItem>
                      <SelectItem value="sent">Enviado</SelectItem>
                      <SelectItem value="delivered">Entregue</SelectItem>
                      <SelectItem value="failed">Falhado</SelectItem>
                      <SelectItem value="pending">Pendente</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Período" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos os Períodos</SelectItem>
                      <SelectItem value="today">Hoje</SelectItem>
                      <SelectItem value="week">Esta Semana</SelectItem>
                      <SelectItem value="month">Este Mês</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Filter className="w-4 h-4 mr-2" />
                    Filtros Avançados
                  </Button>
                </div>

                <NotificationsTable />
              </TabsContent>

              <TabsContent value="templates">
                <NotificationTemplates />
              </TabsContent>

              <TabsContent value="campaigns">
                <div className="text-center py-12">
                  <p className="text-muted-foreground">Funcionalidade de campanhas em desenvolvimento</p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>

      {/* Create Notification Modal */}
      <CreateNotificationModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </div>
  )
}