"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Eye, Copy, Trash2, Plus } from "lucide-react"

const templates = [
  {
    id: "TPL-001",
    name: "Lembrete de Pagamento",
    type: "payment_reminder",
    subject: "Lembrete: Seu pagamento vence em {dias} dias",
    description: "Notificação enviada automaticamente 3 dias antes do vencimento",
    usage: 156,
    lastModified: "2024-09-15",
    active: true,
  },
  {
    id: "TPL-002",
    name: "Aviso de Atraso",
    type: "overdue_notice",
    subject: "URGENTE: Pagamento em atraso - {cliente}",
    description: "Enviado quando um pagamento está em atraso",
    usage: 23,
    lastModified: "2024-09-10",
    active: true,
  },
  {
    id: "TPL-003",
    name: "Confirmação de Pagamento",
    type: "payment_confirmation",
    subject: "Pagamento recebido - Obrigado!",
    description: "Confirmação automática após recebimento de pagamento",
    usage: 342,
    lastModified: "2024-09-08",
    active: true,
  },
  {
    id: "TPL-004",
    name: "Aprovação de Crédito",
    type: "credit_approval",
    subject: "Parabéns! Seu crédito foi aprovado",
    description: "Notificação de aprovação de nova operação de crédito",
    usage: 45,
    lastModified: "2024-09-05",
    active: true,
  },
  {
    id: "TPL-005",
    name: "Boas-vindas",
    type: "welcome",
    subject: "Bem-vindo à Homesoft - Gestão de Crédito",
    description: "Mensagem de boas-vindas para novos clientes",
    usage: 89,
    lastModified: "2024-08-28",
    active: false,
  },
]

const getTypeBadge = (type: string) => {
  switch (type) {
    case "payment_reminder":
      return <Badge variant="outline">Lembrete</Badge>
    case "overdue_notice":
      return (
        <Badge variant="outline" className="border-red-200 text-red-700">
          Atraso
        </Badge>
      )
    case "payment_confirmation":
      return (
        <Badge variant="outline" className="border-green-200 text-green-700">
          Confirmação
        </Badge>
      )
    case "credit_approval":
      return (
        <Badge variant="outline" className="border-blue-200 text-blue-700">
          Aprovação
        </Badge>
      )
    case "welcome":
      return (
        <Badge variant="outline" className="border-purple-200 text-purple-700">
          Boas-vindas
        </Badge>
      )
    default:
      return <Badge variant="outline">{type}</Badge>
  }
}

export function NotificationTemplates() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Modelos de Notificação</h3>
          <p className="text-sm text-muted-foreground">Gerencie os modelos de email e notificações</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          Novo Modelo
        </Button>
      </div>

      {/* Templates Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {templates.map((template) => (
          <Card key={template.id} className={`${!template.active ? "opacity-60" : ""}`}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">{template.name}</CardTitle>
                <div className="flex items-center space-x-2">
                  {getTypeBadge(template.type)}
                  {template.active ? (
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Ativo</Badge>
                  ) : (
                    <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Inativo</Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Assunto:</p>
                <p className="text-sm">{template.subject}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-muted-foreground">Descrição:</p>
                <p className="text-sm text-muted-foreground">{template.description}</p>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div>
                  <span className="text-muted-foreground">Usado: </span>
                  <span className="font-medium">{template.usage}x</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Modificado: </span>
                  <span className="font-medium">{template.lastModified}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex space-x-2">
                  <Button variant="ghost" size="sm">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
                <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
