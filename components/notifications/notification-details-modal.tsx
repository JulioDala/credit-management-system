"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bell, Mail, Calendar, User, Send, CheckCircle, X, Clock, FileText } from "lucide-react"

interface Notification {
  id: string
  type: string
  subject: string
  recipient: string
  clientName: string
  operationId: string
  sentDate: string
  status: string
  channel: string
  template: string
  content: string
}

interface NotificationDetailsModalProps {
  notification: Notification | null
  isOpen: boolean
  onClose: () => void
}

export function NotificationDetailsModal({ notification, isOpen, onClose }: NotificationDetailsModalProps) {
  if (!notification) return null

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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Detalhes da Notificação {notification.id}</span>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Send className="w-4 h-4 mr-2" />
                Reenviar
              </Button>
              <Button variant="outline" size="sm">
                <FileText className="w-4 h-4 mr-2" />
                Exportar
              </Button>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Notification Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="w-5 h-5" />
                  <span>Informações da Notificação</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">ID da Notificação</label>
                    <p className="font-mono font-semibold">{notification.id}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Status</label>
                    <div className="mt-1">{getStatusBadge(notification.status)}</div>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Tipo de Notificação</label>
                  <div className="mt-1">{getTypeBadge(notification.type)}</div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Modelo Utilizado</label>
                  <p className="font-medium">{notification.template}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Canal</label>
                    <Badge variant="outline" className="capitalize">
                      {notification.channel}
                    </Badge>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Operação</label>
                    <p className="font-mono">{notification.operationId}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recipient Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="w-5 h-5" />
                  <span>Informações do Destinatário</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Cliente</label>
                  <p className="font-semibold">{notification.clientName}</p>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Email</label>
                    <p>{notification.recipient}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Data de Envio</label>
                    <p>{notification.sentDate}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Message Content */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mail className="w-5 h-5" />
                <span>Conteúdo da Mensagem</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Assunto</label>
                <p className="font-semibold text-lg">{notification.subject}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground">Conteúdo</label>
                <div className="mt-2 p-4 bg-muted/50 rounded-lg border">
                  <p className="text-sm leading-relaxed">{notification.content}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Delivery Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Send className="w-5 h-5" />
                <span>Status de Entrega</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        notification.status === "delivered"
                          ? "bg-green-500"
                          : notification.status === "sent"
                            ? "bg-blue-500"
                            : notification.status === "pending"
                              ? "bg-orange-500"
                              : "bg-red-500"
                      }`}
                    />
                    <div>
                      <p className="font-medium">
                        {notification.status === "delivered"
                          ? "Mensagem entregue com sucesso"
                          : notification.status === "sent"
                            ? "Mensagem enviada"
                            : notification.status === "pending"
                              ? "Mensagem pendente de envio"
                              : "Falha na entrega da mensagem"}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {notification.status === "delivered"
                          ? "O destinatário recebeu a notificação"
                          : notification.status === "sent"
                            ? "Aguardando confirmação de entrega"
                            : notification.status === "pending"
                              ? "Mensagem na fila de envio"
                              : "Erro no envio - verificar configurações de email"}
                      </p>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">{notification.sentDate}</div>
                </div>

                {notification.status === "failed" && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-800">
                      <strong>Motivo da falha:</strong> Email inválido ou servidor de email indisponível. Verifique o
                      endereço de email do cliente e tente novamente.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
