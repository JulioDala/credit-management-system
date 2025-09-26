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
  Edit,
  FileText,
  Download,
  CheckCircle,
  X,
  Clock,
  CreditCard,
  Calendar,
  DollarSign,
  Receipt,
} from "lucide-react"
import { PaymentDetailsModal } from "./payment-details-modal"
import { ViewToggle } from "@/components/ui/view-toggle"

// Mock data for payments
const payments = [
  {
    id: "PAG-2024-001",
    operationId: "OP-2024-001",
    clientName: "João Silva Santos",
    amount: "220,000",
    paymentDate: "2024-09-22",
    dueDate: "2024-09-15",
    method: "transfer",
    status: "confirmed",
    reference: "TRF123456789",
    principal: "180,000",
    interest: "40,000",
    fees: "0",
    receiptUrl: "/receipts/pag-001.pdf",
  },
  {
    id: "PAG-2024-002",
    operationId: "OP-2024-002",
    clientName: "Maria Santos Costa",
    amount: "300,000",
    paymentDate: "2024-09-21",
    dueDate: "2024-09-20",
    method: "cash",
    status: "confirmed",
    reference: "CASH001",
    principal: "250,000",
    interest: "50,000",
    fees: "0",
    receiptUrl: "/receipts/pag-002.pdf",
  },
  {
    id: "PAG-2024-003",
    operationId: "OP-2024-003",
    clientName: "Pedro Costa Ferreira",
    amount: "150,000",
    paymentDate: "2024-09-20",
    dueDate: "2024-09-10",
    method: "check",
    status: "pending",
    reference: "CHK789012",
    principal: "120,000",
    interest: "30,000",
    fees: "0",
    receiptUrl: null,
  },
  {
    id: "PAG-2024-004",
    operationId: "OP-2024-005",
    clientName: "Empresa ABC Lda",
    amount: "450,000",
    paymentDate: "2024-09-19",
    dueDate: "2024-09-12",
    method: "transfer",
    status: "confirmed",
    reference: "TRF987654321",
    principal: "380,000",
    interest: "70,000",
    fees: "0",
    receiptUrl: "/receipts/pag-004.pdf",
  },
  {
    id: "PAG-2024-005",
    operationId: "OP-2024-001",
    clientName: "João Silva Santos",
    amount: "220,000",
    paymentDate: "2024-09-18",
    dueDate: "2024-09-15",
    method: "card",
    status: "failed",
    reference: "CARD456789",
    principal: "185,000",
    interest: "35,000",
    fees: "0",
    receiptUrl: null,
  },
]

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

export function PaymentsTable() {
  const [selectedPayment, setSelectedPayment] = useState<(typeof payments)[0] | null>(null)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
  const [view, setView] = useState<"table" | "cards">("table")

  const handleViewDetails = (payment: (typeof payments)[0]) => {
    setSelectedPayment(payment)
    setIsDetailsModalOpen(true)
  }

  const CardsView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {payments.map((payment) => (
        <Card
          key={payment.id}
          className="group hover:shadow-lg transition-all duration-200 border-l-4 border-l-green-500/20 hover:border-l-green-500"
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="text-lg font-bold text-foreground font-mono">{payment.id}</CardTitle>
                <p className="text-sm text-muted-foreground font-medium">{payment.clientName}</p>
                <p className="text-xs text-muted-foreground font-mono">{payment.operationId}</p>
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
                  <DropdownMenuItem onClick={() => handleViewDetails(payment)}>
                    <Eye className="mr-2 h-4 w-4" />
                    Ver Detalhes
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Edit className="mr-2 h-4 w-4" />
                    Editar
                  </DropdownMenuItem>
                  {payment.receiptUrl && (
                    <DropdownMenuItem>
                      <Download className="mr-2 h-4 w-4" />
                      Baixar Comprovante
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem>
                    <FileText className="mr-2 h-4 w-4" />
                    Gerar Recibo
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              {getStatusBadge(payment.status)}
              {getMethodBadge(payment.method)}
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Valor Total</span>
                </div>
                <span className="font-bold text-xl text-primary">{payment.amount} Kz</span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Principal</p>
                  <p className="font-semibold">{payment.principal} Kz</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Juros</p>
                  <p className="font-semibold text-orange-600">{payment.interest} Kz</p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Data de Pagamento</span>
                </div>
                <span
                  className={`font-semibold ${isOverdue(payment.dueDate, payment.paymentDate) ? "text-red-600" : ""}`}
                >
                  {payment.paymentDate}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Data de Vencimento</span>
                </div>
                <span className="text-sm text-muted-foreground">{payment.dueDate}</span>
              </div>
            </div>

            {isOverdue(payment.dueDate, payment.paymentDate) && (
              <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                <X className="w-4 h-4 text-red-600" />
                <span className="text-sm font-medium text-red-800">Pagamento em Atraso</span>
              </div>
            )}

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <Receipt className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium">Referência</span>
              </div>
              <span className="font-mono text-xs bg-muted px-2 py-1 rounded">{payment.reference}</span>
            </div>

            {payment.receiptUrl && (
              <div className="pt-2">
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  <Download className="w-4 h-4 mr-2" />
                  Baixar Comprovante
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
        <CardHeader className="border-b bg-gradient-to-r from-green-500/5 to-green-500/10">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-bold text-foreground flex items-center space-x-2">
              <CreditCard className="w-6 h-6 text-green-600" />
              <span>Histórico de Pagamentos</span>
            </CardTitle>
            <ViewToggle view={view} onViewChange={setView} />
          </div>
        </CardHeader>
        <CardContent className="p-6">
          {view === "table" ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pagamento</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Operação</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Data de Pagamento</TableHead>
                  <TableHead>Data de Vencimento</TableHead>
                  <TableHead>Método</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Referência</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell>
                      <div className="font-medium font-mono">{payment.id}</div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{payment.clientName}</div>
                    </TableCell>
                    <TableCell>
                      <div className="font-mono text-sm">{payment.operationId}</div>
                    </TableCell>
                    <TableCell className="font-medium">{payment.amount} Kz</TableCell>
                    <TableCell>
                      <div className={isOverdue(payment.dueDate, payment.paymentDate) ? "text-red-600" : ""}>
                        {payment.paymentDate}
                        {isOverdue(payment.dueDate, payment.paymentDate) && (
                          <div className="text-xs text-red-600">Em atraso</div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{payment.dueDate}</TableCell>
                    <TableCell>{getMethodBadge(payment.method)}</TableCell>
                    <TableCell>{getStatusBadge(payment.status)}</TableCell>
                    <TableCell className="font-mono text-sm">{payment.reference}</TableCell>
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
                          <DropdownMenuItem onClick={() => handleViewDetails(payment)}>
                            <Eye className="mr-2 h-4 w-4" />
                            Ver Detalhes
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Editar
                          </DropdownMenuItem>
                          {payment.receiptUrl && (
                            <DropdownMenuItem>
                              <Download className="mr-2 h-4 w-4" />
                              Baixar Comprovante
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem>
                            <FileText className="mr-2 h-4 w-4" />
                            Gerar Recibo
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

      <PaymentDetailsModal
        payment={selectedPayment}
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
      />
    </>
  )
}
