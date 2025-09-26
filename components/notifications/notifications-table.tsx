"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  MoreHorizontal,
  Eye,
  Send,
  Trash2,
  CheckCircle,
  X,
  Clock,
  Mail,
  Bell,
  MessageSquare,
  Calendar,
} from "lucide-react"
import { NotificationDetailsModal } from "./notification-details-modal"
import { ViewToggle } from "@/components/ui/view-toggle"

// Mock data for notifications
const notifications = [
  {
    id: "NOT-2024-001",
    type: "payment_reminder",
    subject: "Lembrete: Pagamento vence em 3 dias",
    recipient: "joao.silva@email.com",
    clientName: "João Silva Santos",
    operationId: "OP-2024-001",
    sentDate: "2024-09-22 09:30",
    status: "delivered",
    channel: "email",
    template: "Lembrete de Pagamento",
    content: "Prezado cliente, seu pagamento de 220.000 Kz vence em 3 dias...",
  },
  {
    id: "NOT-2024-002",
    type: "overdue_notice",
    subject: "URGENTE: Pagamento em atraso",
    recipient: "maria.santos@email.com",
    clientName: "Maria Santos Costa",
    operationId: "OP-2024-002",
    sentDate: "2024-09-21 14:15",
    status: "delivered",
    channel: "email",
    template: "Aviso de Atraso",
    content: "Prezada cliente, identificamos que seu pagamento está em atraso...",
  },
  {
    id: "NOT-2024-003",
    type: "payment_confirmation",
    subject: "Pagamento recebido com sucesso",
    recipient: "pedro.costa@email.com",
    clientName: "Pedro Costa Ferreira",
    operationId: "OP-2024-003",
    sentDate: "2024-09-20 16:45",
    status: "delivered",
    channel: "email",
    template: "Confirmação de Pagamento",
    content: "Prezado cliente, confirmamos o recebimento do seu pagamento...",
  },
  {
    id: "NOT-2024-004",
    type: "credit_approval",
    subject: "Crédito aprovado - Próximos passos",
    recipient: "ana.ferreira@email.com",
    clientName: "Ana Ferreira Lima",
    operationId: "OP-2024-006",
    sentDate: "2024-09-19 11:20",
    status: "failed",
    channel: "email",
    template: "Aprovação de Crédito",
    content: "Prezada cliente, temos o prazer de informar que seu crédito foi aprovado...",
  },
  {
    id: "NOT-2024-005",
    type: "payment_reminder",
    subject: "Lembrete: Pagamento vence hoje",
    recipient: "contato@empresaabc.co.ao",
    clientName: "Empresa ABC Lda",
    operationId: "OP-2024-005",
    sentDate: "2024-09-18 08:00",
    status: "pending",
    channel: "email",
    template: "Lembrete de Pagamento",
    content: "Prezados, lembramos que o pagamento de 450.000 Kz vence hoje...",
  },
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case "delivered":
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
          <CheckCircle className="w-3 h-3 mr-1" />
          Entregue
        </Badge>
      )
    case "sent":
      return (
        <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
          <Send className="w-3 h-3 mr-1" />
          Enviado
        </Badge>
      )
    case "pending":
      return (
        <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
          <Clock className="w-3 h-3 mr-1" />
          Pendente
        </Badge>
      )
    case "failed":
      return (
        <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
          <X className="w-3 h-3 mr-1" />
          Falhado
        </Badge>
      )
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

const getTypeBadge = (type: string) => {
  switch (type) {
    case "payment_reminder":
      return <Badge variant="outline">Lembrete de Pagamento</Badge>
    case "overdue_notice":
      return (
        <Badge variant="outline" className="border-red-200 text-red-700">
          Aviso de Atraso
        </Badge>
      )
    case "payment_confirmation":
      return (
        <Badge variant="outline" className="border-green-200 text-green-700">
          Confirmação de Pagamento
        </Badge>
      )
    case "credit_approval":
      return (
        <Badge variant="outline" className="border-blue-200 text-blue-700">
          Aprovação de Crédito
        </Badge>
      )
    default:
      return <Badge variant="outline">{type}</Badge>
  }
}

export function NotificationsTable() {
  const [selectedNotification, setSelectedNotification] = useState<(typeof notifications)[0] | null>(null)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
  const [view, setView] = useState<"table" | "cards">("table")

  const handleViewDetails = (notification: (typeof notifications)[0]) => {
    setSelectedNotification(notification)
    setIsDetailsModalOpen(true)
  }

  const CardsView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {notifications.map((notification) => (
        <Card
          key={notification.id}
          className="group hover:shadow-lg transition-all duration-200 border-l-4 border-l-blue-500/20 hover:border-l-blue-500"
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="text-lg font-bold text-foreground font-mono">{notification.id}</CardTitle>
                <p className="text-sm text-muted-foreground font-medium">{notification.clientName}</p>
                <p className="text-xs text-muted-foreground font-mono">{notification.operationId}</p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Ações</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => handleViewDetails(notification)}>
                    <Eye className="mr-2 h-4 w-4" />
                    Ver Detalhes
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Send className="mr-2 h-4 w-4" />
                    Reenviar
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-red-600">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Excluir
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              {getStatusBadge(notification.status)}
              {getTypeBadge(notification.type)}
            </div>

            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MessageSquare className="w-4 h-4 text-muted-foreground mt-1" />
                <div className="flex-1">
                  <p className="font-semibold text-sm line-clamp-2">{notification.subject}</p>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-3">{notification.content}</p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm truncate">{notification.recipient}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Enviado em</span>
                </div>
                <span className="text-sm font-mono">{notification.sentDate}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <Bell className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium">Template</span>
              </div>
              <span className="text-xs bg-muted px-2 py-1 rounded">{notification.template}</span>
            </div>

            {notification.status === "failed" && (
              <div className="pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Tentar Reenviar
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )

  return (
    <>
      <Card className="shadow-sm border-0 bg-gradient-to-r from-background to-muted/20">
        <CardHeader className="border-b bg-gradient-to-r from-blue-500/5 to-blue-500/10">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-bold text-foreground flex items-center space-x-2">
              <Bell className="w-6 h-6 text-blue-600" />
              <span>Histórico de Notificações</span>
            </CardTitle>
            <ViewToggle view={view} onViewChange={setView} />
          </div>
        </CardHeader>
        <CardContent className="p-6">
          {view === "table" ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Notificação</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Destinatário</TableHead>
                  <TableHead>Assunto</TableHead>
                  <TableHead>Data de Envio</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Canal</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {notifications.map((notification) => (
                  <TableRow key={notification.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium font-mono">{notification.id}</div>
                        <div className="text-sm text-muted-foreground">{notification.operationId}</div>
                      </div>
                    </TableCell>
                    <TableCell>{getTypeBadge(notification.type)}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{notification.clientName}</div>
                        <div className="text-sm text-muted-foreground flex items-center">
                          <Mail className="w-3 h-3 mr-1" />
                          {notification.recipient}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-xs">
                      <div className="truncate font-medium">{notification.subject}</div>
                    </TableCell>
                    <TableCell className="text-sm">{notification.sentDate}</TableCell>
                    <TableCell>{getStatusBadge(notification.status)}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {notification.channel}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Ações</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => handleViewDetails(notification)}>
                            <Eye className="mr-2 h-4 w-4" />
                            Ver Detalhes
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Send className="mr-2 h-4 w-4" />
                            Reenviar
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Excluir
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <CardsView />
          )}
        </CardContent>
      </Card>

      <NotificationDetailsModal
        notification={selectedNotification}
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
      />
    </>
  )
}
