"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Eye, Download, FileText, Calendar, Database, BarChart3 } from "lucide-react"
import { ViewToggle } from "@/components/ui/view-toggle"

const reportsData = [
  {
    id: "REL-001",
    type: "Operações de Crédito",
    period: "Janeiro 2025",
    generated: "2025-01-15",
    status: "Concluído",
    records: 156,
    size: "2.3 MB",
  },
  {
    id: "REL-002",
    type: "Pagamentos Recebidos",
    period: "Janeiro 2025",
    generated: "2025-01-15",
    status: "Concluído",
    records: 142,
    size: "1.8 MB",
  },
  {
    id: "REL-003",
    type: "Clientes Inadimplentes",
    period: "Janeiro 2025",
    generated: "2025-01-14",
    status: "Concluído",
    records: 23,
    size: "0.5 MB",
  },
  {
    id: "REL-004",
    type: "Análise Financeira",
    period: "Q4 2024",
    generated: "2025-01-10",
    status: "Concluído",
    records: 847,
    size: "5.2 MB",
  },
  {
    id: "REL-005",
    type: "Histórico de Notificações",
    period: "Dezembro 2024",
    generated: "2025-01-08",
    status: "Processando",
    records: 0,
    size: "-",
  },
]

export function ReportsTable() {
  const [searchTerm, setSearchTerm] = useState("")
  const [view, setView] = useState<"table" | "cards">("table")

  const filteredReports = reportsData.filter(
    (report) =>
      report.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.id.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const CardsView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredReports.map((report) => (
        <Card
          key={report.id}
          className="group hover:shadow-lg transition-all duration-200 border-l-4 border-l-purple-500/20 hover:border-l-purple-500"
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="text-lg font-bold text-foreground font-mono">{report.id}</CardTitle>
                <p className="text-sm text-muted-foreground font-medium">{report.type}</p>
                <div className="flex items-center space-x-2">{getStatusBadge(report.status)}</div>
              </div>
              <div className="p-2 rounded-lg bg-purple-100">
                <FileText className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Período</span>
                </div>
                <span className="font-semibold text-primary">{report.period}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Database className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Registros</span>
                </div>
                <span className="font-semibold">{report.records > 0 ? report.records.toLocaleString() : "-"}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <BarChart3 className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Tamanho</span>
                </div>
                <span className="font-semibold">{report.size}</span>
              </div>
            </div>

            <div className="pt-3 border-t">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Gerado em</span>
                <span className="font-mono">{new Date(report.generated).toLocaleDateString("pt-BR")}</span>
              </div>
            </div>

            {report.status === "Concluído" && (
              <div className="pt-2 space-y-2">
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  <Eye className="w-4 h-4 mr-2" />
                  Visualizar
                </Button>
                <Button variant="default" size="sm" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Baixar Relatório
                </Button>
              </div>
            )}

            {report.status === "Processando" && (
              <div className="pt-2">
                <div className="flex items-center space-x-2 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="w-4 h-4 border-2 border-orange-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm font-medium text-orange-800">Processando...</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Concluído":
        return (
          <Badge variant="default" className="bg-green-100 text-green-800">
            Concluído
          </Badge>
        )
      case "Processando":
        return <Badge variant="secondary">Processando</Badge>
      case "Erro":
        return <Badge variant="destructive">Erro</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <Card className="shadow-sm border-0 bg-gradient-to-r from-background to-muted/20">
      <CardHeader className="border-b bg-gradient-to-r from-purple-500/5 to-purple-500/10">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold text-foreground flex items-center space-x-2">
            <FileText className="w-6 h-6 text-purple-600" />
            <span>Relatórios Gerados</span>
          </CardTitle>
          <ViewToggle view={view} onViewChange={setView} />
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center space-x-2">
          <div className="relative flex-1">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar relatórios..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8"
            />
          </div>
        </div>

        {view === "table" ? (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Tipo de Relatório</TableHead>
                  <TableHead>Período</TableHead>
                  <TableHead>Data de Geração</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Registros</TableHead>
                  <TableHead>Tamanho</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell className="font-medium">{report.id}</TableCell>
                    <TableCell>{report.type}</TableCell>
                    <TableCell>{report.period}</TableCell>
                    <TableCell>{new Date(report.generated).toLocaleDateString("pt-BR")}</TableCell>
                    <TableCell>{getStatusBadge(report.status)}</TableCell>
                    <TableCell>{report.records > 0 ? report.records.toLocaleString() : "-"}</TableCell>
                    <TableCell>{report.size}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        {report.status === "Concluído" && (
                          <Button variant="ghost" size="sm">
                            <Download className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <CardsView />
        )}
      </CardContent>
    </Card>
  )
}
