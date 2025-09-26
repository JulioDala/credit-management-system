"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CreditCard, Calendar, Clock, TrendingUp, FileText, Download, Edit } from "lucide-react"

interface CreditOperation {
  id: string
  clientName: string
  clientId: string
  amount: string
  interestRate: string
  term: string
  startDate: string
  dueDate: string
  status: string
  remainingAmount: string
  nextPaymentDate: string
  nextPaymentAmount: string
  totalPaid: string
  paymentsCount: string
}

interface CreditOperationDetailsModalProps {
  operation: CreditOperation | null
  isOpen: boolean
  onClose: () => void
}

// Mock payment history data
const paymentHistory = [
  {
    id: "1",
    date: "2024-09-15",
    amount: "220,000",
    principal: "180,000",
    interest: "40,000",
    status: "paid",
  },
  {
    id: "2",
    date: "2024-08-15",
    amount: "220,000",
    principal: "185,000",
    interest: "35,000",
    status: "paid",
  },
  {
    id: "3",
    date: "2024-07-15",
    amount: "220,000",
    principal: "190,000",
    interest: "30,000",
    status: "paid",
  },
  {
    id: "4",
    date: "2024-10-15",
    amount: "220,000",
    principal: "195,000",
    interest: "25,000",
    status: "pending",
  },
]

export function CreditOperationDetailsModal({ operation, isOpen, onClose }: CreditOperationDetailsModalProps) {
  if (!operation) return null

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Ativo</Badge>
      case "completed":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Concluído</Badge>
      case "overdue":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Em Atraso</Badge>
      case "cancelled":
        return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Cancelado</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPaymentStatusBadge = (status: string) => {
    switch (status) {
      case "paid":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Pago</Badge>
      case "pending":
        return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Pendente</Badge>
      case "overdue":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Em Atraso</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Detalhes da Operação {operation.id}</span>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Edit className="w-4 h-4 mr-2" />
                Editar
              </Button>
              <Button variant="outline" size="sm">
                <FileText className="w-4 h-4 mr-2" />
                Contrato
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Exportar
              </Button>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Operation Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CreditCard className="w-5 h-5" />
                  <span>Informações da Operação</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Número da Operação</label>
                    <p className="font-mono font-semibold">{operation.id}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Status</label>
                    <div className="mt-1">{getStatusBadge(operation.status)}</div>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Cliente</label>
                  <p className="font-semibold">{operation.clientName}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Data de Início</label>
                    <p>{operation.startDate}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Data de Vencimento</label>
                    <p>{operation.dueDate}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Financial Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5" />
                  <span>Detalhes Financeiros</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Valor Original</label>
                    <p className="text-lg font-bold text-primary">{operation.amount} Kz</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Taxa de Juros</label>
                    <p className="text-lg font-bold">{operation.interestRate}% a.a.</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Prazo</label>
                    <p className="font-semibold">{operation.term} meses</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Progresso</label>
                    <p className="font-semibold">{operation.paymentsCount}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Total Pago</label>
                    <p className="text-lg font-bold text-green-600">{operation.totalPaid} Kz</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Valor Restante</label>
                    <p className="text-lg font-bold text-orange-600">{operation.remainingAmount} Kz</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>Resumo de Pagamentos</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">Próximo Pagamento</p>
                  <p className="text-xl font-bold text-primary">{operation.nextPaymentAmount} Kz</p>
                  <p className="text-sm text-muted-foreground">{operation.nextPaymentDate}</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">Pagamentos Realizados</p>
                  <p className="text-xl font-bold text-green-600">
                    {operation.paymentsCount.split("/")[0]} de {operation.paymentsCount.split("/")[1]}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {Math.round(
                      (Number.parseInt(operation.paymentsCount.split("/")[0]) /
                        Number.parseInt(operation.paymentsCount.split("/")[1])) *
                        100,
                    )}
                    % concluído
                  </p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">Pagamentos Restantes</p>
                  <p className="text-xl font-bold text-orange-600">
                    {Number.parseInt(operation.paymentsCount.split("/")[1]) -
                      Number.parseInt(operation.paymentsCount.split("/")[0])}
                  </p>
                  <p className="text-sm text-muted-foreground">parcelas</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>Histórico de Pagamentos</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Data</TableHead>
                    <TableHead>Valor Total</TableHead>
                    <TableHead>Principal</TableHead>
                    <TableHead>Juros</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paymentHistory.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>{payment.date}</TableCell>
                      <TableCell className="font-medium">{payment.amount} Kz</TableCell>
                      <TableCell>{payment.principal} Kz</TableCell>
                      <TableCell>{payment.interest} Kz</TableCell>
                      <TableCell>{getPaymentStatusBadge(payment.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
