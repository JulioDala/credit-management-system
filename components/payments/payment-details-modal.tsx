"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Banknote, Calendar, CreditCard, FileText, Download, Edit, CheckCircle, X, Clock } from "lucide-react"

interface Payment {
  id: string
  operationId: string
  clientName: string
  amount: string
  paymentDate: string
  dueDate: string
  method: string
  status: string
  reference: string
  principal: string
  interest: string
  fees: string
  receiptUrl: string | null
}

interface PaymentDetailsModalProps {
  payment: Payment | null
  isOpen: boolean
  onClose: () => void
}

export function PaymentDetailsModal({ payment, isOpen, onClose }: PaymentDetailsModalProps) {
  if (!payment) return null

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            <CheckCircle className="w-3 h-3 mr-1" />
            Confirmado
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

  const getMethodBadge = (method: string) => {
    switch (method) {
      case "cash":
        return <Badge variant="outline">Dinheiro</Badge>
      case "transfer":
        return <Badge variant="outline">Transferência</Badge>
      case "check":
        return <Badge variant="outline">Cheque</Badge>
      case "card":
        return <Badge variant="outline">Cartão</Badge>
      default:
        return <Badge variant="outline">{method}</Badge>
    }
  }

  const isOverdue = (dueDate: string, paymentDate: string) => {
    return new Date(paymentDate) > new Date(dueDate)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Detalhes do Pagamento {payment.id}</span>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Edit className="w-4 h-4 mr-2" />
                Editar
              </Button>
              {payment.receiptUrl && (
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Comprovante
                </Button>
              )}
              <Button variant="outline" size="sm">
                <FileText className="w-4 h-4 mr-2" />
                Gerar Recibo
              </Button>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Payment Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Banknote className="w-5 h-5" />
                  <span>Informações do Pagamento</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">ID do Pagamento</label>
                    <p className="font-mono font-semibold">{payment.id}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Status</label>
                    <div className="mt-1">{getStatusBadge(payment.status)}</div>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Cliente</label>
                  <p className="font-semibold">{payment.clientName}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Operação de Crédito</label>
                  <p className="font-mono">{payment.operationId}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Método de Pagamento</label>
                    <div className="mt-1">{getMethodBadge(payment.method)}</div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Referência</label>
                    <p className="font-mono">{payment.reference}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Date Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Informações de Data</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Data de Vencimento</label>
                    <p>{payment.dueDate}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Data de Pagamento</label>
                    <p className={isOverdue(payment.dueDate, payment.paymentDate) ? "text-red-600 font-medium" : ""}>
                      {payment.paymentDate}
                      {isOverdue(payment.dueDate, payment.paymentDate) && (
                        <span className="block text-xs text-red-600">Pagamento em atraso</span>
                      )}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Dias de Atraso</label>
                  <p className={isOverdue(payment.dueDate, payment.paymentDate) ? "text-red-600 font-medium" : ""}>
                    {isOverdue(payment.dueDate, payment.paymentDate)
                      ? Math.ceil(
                          (new Date(payment.paymentDate).getTime() - new Date(payment.dueDate).getTime()) /
                            (1000 * 60 * 60 * 24),
                        ) + " dias"
                      : "Pagamento em dia"}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Financial Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="w-5 h-5" />
                <span>Detalhamento Financeiro</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">Valor Total</p>
                  <p className="text-2xl font-bold text-primary">{payment.amount} Kz</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">Principal</p>
                  <p className="text-2xl font-bold text-green-600">{payment.principal} Kz</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">Juros</p>
                  <p className="text-2xl font-bold text-orange-600">{payment.interest} Kz</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">Taxas</p>
                  <p className="text-2xl font-bold text-gray-600">{payment.fees} Kz</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Receipt and Documents */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="w-5 h-5" />
                <span>Comprovantes e Documentos</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {payment.receiptUrl ? (
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium">Comprovante de Pagamento</p>
                        <p className="text-sm text-muted-foreground">Enviado em {payment.paymentDate}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between p-3 border rounded-lg bg-muted/50">
                    <div className="flex items-center space-x-3">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium text-muted-foreground">Comprovante não disponível</p>
                        <p className="text-sm text-muted-foreground">Nenhum comprovante foi enviado</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" disabled>
                      Não disponível
                    </Button>
                  </div>
                )}

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Recibo de Pagamento</p>
                      <p className="text-sm text-muted-foreground">Gerado automaticamente</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Gerar Recibo
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
