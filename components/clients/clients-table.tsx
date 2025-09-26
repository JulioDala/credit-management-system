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
  Trash2,
  FileText,
  Phone,
  Mail,
  User,
  Building2,
  CreditCard,
  AlertTriangle,
} from "lucide-react"
import { ClientDetailsModal } from "./client-details-modal"
import { ViewToggle } from "@/components/ui/view-toggle"

// Mock data for clients
const clients = [
  {
    id: "1",
    name: "João Silva Santos",
    bi: "004567890LA041",
    phone: "+244 923 456 789",
    email: "joao.silva@email.com",
    status: "active",
    type: "individual",
    creditLimit: "2,500,000",
    currentDebt: "0",
    registrationDate: "2024-01-15",
    lastActivity: "2024-09-20",
  },
  {
    id: "2",
    name: "Maria Santos Costa",
    bi: "005678901LA042",
    phone: "+244 924 567 890",
    email: "maria.santos@email.com",
    status: "debt",
    type: "individual",
    creditLimit: "1,800,000",
    currentDebt: "450,000",
    registrationDate: "2024-02-20",
    lastActivity: "2024-09-18",
  },
  {
    id: "3",
    name: "Pedro Costa Ferreira",
    bi: "006789012LA043",
    phone: "+244 925 678 901",
    email: "pedro.costa@email.com",
    status: "active",
    type: "individual",
    creditLimit: "3,200,000",
    currentDebt: "0",
    registrationDate: "2024-03-10",
    lastActivity: "2024-09-22",
  },
  {
    id: "4",
    name: "Ana Ferreira Lima",
    bi: "007890123LA044",
    phone: "+244 926 789 012",
    email: "ana.ferreira@email.com",
    status: "inactive",
    type: "individual",
    creditLimit: "1,500,000",
    currentDebt: "0",
    registrationDate: "2024-01-05",
    lastActivity: "2024-08-15",
  },
  {
    id: "5",
    name: "Empresa ABC Lda",
    bi: "5417000001",
    phone: "+244 927 890 123",
    email: "contato@empresaabc.co.ao",
    status: "active",
    type: "company",
    creditLimit: "15,000,000",
    currentDebt: "2,300,000",
    registrationDate: "2024-04-12",
    lastActivity: "2024-09-21",
  },
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case "active":
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Ativo</Badge>
    case "inactive":
      return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Inativo</Badge>
    case "debt":
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Em Dívida</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

const getTypeBadge = (type: string) => {
  switch (type) {
    case "individual":
      return <Badge variant="outline">Pessoa Física</Badge>
    case "company":
      return <Badge variant="outline">Pessoa Jurídica</Badge>
    default:
      return <Badge variant="outline">{type}</Badge>
  }
}

export function ClientsTable() {
  const [selectedClient, setSelectedClient] = useState<(typeof clients)[0] | null>(null)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
  const [view, setView] = useState<"table" | "cards">("table")

  const handleViewDetails = (client: (typeof clients)[0]) => {
    setSelectedClient(client)
    setIsDetailsModalOpen(true)
  }

  const CardsView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {clients.map((client) => (
        <Card
          key={client.id}
          className="group hover:shadow-lg transition-all duration-200 border-l-4 border-l-primary/20 hover:border-l-primary"
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  {client.type === "company" ? (
                    <Building2 className="w-5 h-5 text-primary" />
                  ) : (
                    <User className="w-5 h-5 text-primary" />
                  )}
                </div>
                <div>
                  <CardTitle className="text-lg font-semibold text-foreground">{client.name}</CardTitle>
                  <p className="text-sm text-muted-foreground font-mono">{client.bi}</p>
                </div>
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
                  <DropdownMenuItem onClick={() => handleViewDetails(client)}>
                    <Eye className="mr-2 h-4 w-4" />
                    Ver Detalhes
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Edit className="mr-2 h-4 w-4" />
                    Editar
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <FileText className="mr-2 h-4 w-4" />
                    Documentos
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
              {getStatusBadge(client.status)}
              {getTypeBadge(client.type)}
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span>{client.phone}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span className="truncate">{client.email}</span>
              </div>
            </div>

            <div className="pt-3 border-t space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <CreditCard className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Limite de Crédito</span>
                </div>
                <span className="font-semibold text-primary">{client.creditLimit} Kz</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {client.currentDebt !== "0" && <AlertTriangle className="w-4 h-4 text-red-500" />}
                  <span className="text-sm font-medium">Dívida Atual</span>
                </div>
                <span className={`font-semibold ${client.currentDebt !== "0" ? "text-red-600" : "text-green-600"}`}>
                  {client.currentDebt} Kz
                </span>
              </div>
            </div>

            <div className="pt-2 text-xs text-muted-foreground">Última atividade: {client.lastActivity}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  )

  return (
    <>
      <Card className="shadow-sm border-0 bg-gradient-to-r from-background to-muted/20">
        <CardHeader className="border-b bg-gradient-to-r from-primary/5 to-primary/10">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-bold text-foreground flex items-center space-x-2">
              <User className="w-6 h-6 text-primary" />
              <span>Gestão de Clientes</span>
            </CardTitle>
            <ViewToggle view={view} onViewChange={setView} />
          </div>
        </CardHeader>
        <CardContent className="p-6">
          {view === "table" ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cliente</TableHead>
                  <TableHead>BI/NIF</TableHead>
                  <TableHead>Contacto</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Limite de Crédito</TableHead>
                  <TableHead>Dívida Atual</TableHead>
                  <TableHead>Última Atividade</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clients.map((client) => (
                  <TableRow key={client.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{client.name}</div>
                        <div className="text-sm text-muted-foreground">{client.email}</div>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{client.bi}</TableCell>
                    <TableCell>
                      <div className="flex flex-col space-y-1">
                        <div className="flex items-center space-x-1 text-sm">
                          <Phone className="w-3 h-3" />
                          <span>{client.phone}</span>
                        </div>
                        <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                          <Mail className="w-3 h-3" />
                          <span>{client.email}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(client.status)}</TableCell>
                    <TableCell>{getTypeBadge(client.type)}</TableCell>
                    <TableCell className="font-medium">{client.creditLimit} Kz</TableCell>
                    <TableCell className={client.currentDebt !== "0" ? "text-red-600 font-medium" : ""}>
                      {client.currentDebt} Kz
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{client.lastActivity}</TableCell>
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
                          <DropdownMenuItem onClick={() => handleViewDetails(client)}>
                            <Eye className="mr-2 h-4 w-4" />
                            Ver Detalhes
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <FileText className="mr-2 h-4 w-4" />
                            Documentos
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

      <ClientDetailsModal
        client={selectedClient}
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
      />
    </>
  )
}
