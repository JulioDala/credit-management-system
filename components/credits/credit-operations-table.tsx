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
  Calculator,
  AlertTriangle,
  TrendingUp,
  Calendar,
  DollarSign,
  Percent,
  Clock,
} from "lucide-react"
import { CreditOperationDetailsModal } from "./credit-operation-details-modal"
import { ViewToggle } from "@/components/ui/view-toggle"

// Mock data for credit operations
const creditOperations = [
  {
    id: "OP-2024-001",
    clientName: "João Silva Santos",
    clientId: "1",
    amount: "2,500,000",
    interestRate: "15.5",
    term: "12",
    startDate: "2024-01-15",
    dueDate: "2025-01-15",
    status: "active",
    remainingAmount: "1,800,000",
    nextPaymentDate: "2024-10-15",
    nextPaymentAmount: "220,000",
    totalPaid: "700,000",
    paymentsCount: "3/12",
  },
  {
    id: "OP-2024-002",
    clientName: "Maria Santos Costa",
    clientId: "2",
    amount: "1,800,000",
    interestRate: "18.0",
    term: "6",
    startDate: "2024-02-20",
    dueDate: "2024-08-20",
    status: "overdue",
    remainingAmount: "450,000",
    nextPaymentDate: "2024-09-20",
    nextPaymentAmount: "450,000",
    totalPaid: "1,350,000",
    paymentsCount: "5/6",
  },
  {
    id: "OP-2024-003",
    clientName: "Pedro Costa Ferreira",
    clientId: "3",
    amount: "3,200,000",
    interestRate: "12.0",
    term: "24",
    startDate: "2024-03-10",
    dueDate: "2026-03-10",
    status: "active",
    remainingAmount: "2,800,000",
    nextPaymentDate: "2024-10-10",
    nextPaymentAmount: "150,000",
    totalPaid: "400,000",
    paymentsCount: "2/24",
  },
  {
    id: "OP-2024-004",
    clientName: "Ana Ferreira Lima",
    clientId: "4",
    amount: "1,500,000",
    interestRate: "16.5",
    term: "8",
    startDate: "2024-01-05",
    dueDate: "2024-09-05",
    status: "completed",
    remainingAmount: "0",
    nextPaymentDate: "-",
    nextPaymentAmount: "0",
    totalPaid: "1,500,000",
    paymentsCount: "8/8",
  },
  {
    id: "OP-2024-005",
    clientName: "Empresa ABC Lda",
    clientId: "5",
    amount: "15,000,000",
    interestRate: "14.0",
    term: "36",
    startDate: "2024-04-12",
    dueDate: "2027-04-12",
    status: "active",
    remainingAmount: "12,700,000",
    nextPaymentDate: "2024-10-12",
    nextPaymentAmount: "450,000",
    totalPaid: "2,300,000",
    paymentsCount: "6/36",
  },
]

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

export function CreditOperationsTable() {
  const [selectedOperation, setSelectedOperation] = useState<(typeof creditOperations)[0] | null>(null)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
  const [view, setView] = useState<"table" | "cards">("table")

  const handleViewDetails = (operation: (typeof creditOperations)[0]) => {
    setSelectedOperation(operation)
    setIsDetailsModalOpen(true)
  }

  const CardsView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {creditOperations.map((operation) => (
        <Card
          key={operation.id}
          className="group hover:shadow-lg transition-all duration-200 border-l-4 border-l-cyan-500/20 hover:border-l-cyan-500"
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="text-lg font-bold text-foreground font-mono">{operation.id}</CardTitle>
                <p className="text-sm text-muted-foreground font-medium">{operation.clientName}</p>
                <div className="flex items-center space-x-2">{getStatusBadge(operation.status)}</div>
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
                  <DropdownMenuItem onClick={() => handleViewDetails(operation)}>
                    <Eye className="mr-2 h-4 w-4" />
                    Ver Detalhes
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Edit className="mr-2 h-4 w-4" />
                    Editar
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Calculator className="mr-2 h-4 w-4" />
                    Recalcular
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <FileText className="mr-2 h-4 w-4" />
                    Contrato
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Valor Original</span>
                </div>
                <p className="font-bold text-lg text-primary">{operation.amount} Kz</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <Percent className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Taxa</span>
                </div>
                <p className="font-bold text-lg text-orange-600">{operation.interestRate}%</p>
              </div>
            </div>

            <div className="pt-3 border-t space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Prazo</span>
                </div>
                <span className="font-semibold">{operation.term} meses</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Valor Restante</span>
                </div>
                <span
                  className={`font-semibold ${operation.remainingAmount !== "0" ? "text-red-600" : "text-green-600"}`}
                >
                  {operation.remainingAmount} Kz
                </span>
              </div>
            </div>

            {operation.status === "overdue" && (
              <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                <div className="text-sm">
                  <p className="font-medium text-red-800">Pagamento em Atraso</p>
                  <p className="text-red-600">Vencido: {operation.nextPaymentDate}</p>
                </div>
              </div>
            )}

            {operation.nextPaymentDate !== "-" && operation.status !== "overdue" && (
              <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">Próximo Pagamento</span>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-blue-900">{operation.nextPaymentAmount} Kz</p>
                  <p className="text-xs text-blue-600">{operation.nextPaymentDate}</p>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Progresso</span>
                <span className="font-mono">{operation.paymentsCount}</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${
                      (Number.parseInt(operation.paymentsCount.split("/")[0]) /
                        Number.parseInt(operation.paymentsCount.split("/")[1])) *
                      100
                    }%`,
                  }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )

  return (
    <>
      <Card className="shadow-sm border-0 bg-gradient-to-r from-background to-muted/20">
        <CardHeader className="border-b bg-gradient-to-r from-cyan-500/5 to-cyan-500/10">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-bold text-foreground flex items-center space-x-2">
              <TrendingUp className="w-6 h-6 text-cyan-600" />
              <span>Operações de Crédito</span>
            </CardTitle>
            <ViewToggle view={view} onViewChange={setView} />
          </div>
        </CardHeader>
        <CardContent className="p-6">
          {view === "table" ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Operação</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Valor Original</TableHead>
                  <TableHead>Taxa (%)</TableHead>
                  <TableHead>Prazo</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Valor Restante</TableHead>
                  <TableHead>Próximo Pagamento</TableHead>
                  <TableHead>Progresso</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {creditOperations.map((operation) => (
                  <TableRow key={operation.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium font-mono">{operation.id}</div>
                        <div className="text-sm text-muted-foreground">
                          {operation.startDate} - {operation.dueDate}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{operation.clientName}</div>
                    </TableCell>
                    <TableCell className="font-medium">{operation.amount} Kz</TableCell>
                    <TableCell>{operation.interestRate}%</TableCell>
                    <TableCell>{operation.term} meses</TableCell>
                    <TableCell>{getStatusBadge(operation.status)}</TableCell>
                    <TableCell className={operation.remainingAmount !== "0" ? "font-medium" : "text-green-600"}>
                      {operation.remainingAmount} Kz
                    </TableCell>
                    <TableCell>
                      {operation.status === "overdue" ? (
                        <div className="flex items-center space-x-1 text-red-600">
                          <AlertTriangle className="w-4 h-4" />
                          <div>
                            <div className="font-medium">{operation.nextPaymentAmount} Kz</div>
                            <div className="text-xs">Vencido: {operation.nextPaymentDate}</div>
                          </div>
                        </div>
                      ) : operation.nextPaymentDate !== "-" ? (
                        <div>
                          <div className="font-medium">{operation.nextPaymentAmount} Kz</div>
                          <div className="text-sm text-muted-foreground">{operation.nextPaymentDate}</div>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <div className="text-sm font-medium">{operation.paymentsCount}</div>
                        <div className="w-20 bg-muted rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{
                              width: `${
                                (Number.parseInt(operation.paymentsCount.split("/")[0]) /
                                  Number.parseInt(operation.paymentsCount.split("/")[1])) *
                                100
                              }%`,
                            }}
                          />
                        </div>
                      </div>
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
                          <DropdownMenuItem onClick={() => handleViewDetails(operation)}>
                            <Eye className="mr-2 h-4 w-4" />
                            Ver Detalhes
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Calculator className="mr-2 h-4 w-4" />
                            Recalcular
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <FileText className="mr-2 h-4 w-4" />
                            Contrato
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

      <CreditOperationDetailsModal
        operation={selectedOperation}
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
      />
    </>
  )
}
