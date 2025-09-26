"use client"

import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Users, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CreateNotificationModalProps {
  isOpen: boolean
  onClose: () => void
}

export function CreateNotificationModal({ isOpen, onClose }: CreateNotificationModalProps) {
  const [scheduleDate, setScheduleDate] = useState<Date>()
  const [isScheduled, setIsScheduled] = useState(false)
  const [selectedClients, setSelectedClients] = useState<string[]>([])

  const handleSubmit = () => {
    // Aqui você pode adicionar a lógica de submissão do formulário
    // Por exemplo, enviar os dados para uma API
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Criar Nova Notificação</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Notification Type */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mail className="w-5 h-5" />
                <span>Tipo de Notificação</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type">Tipo de Notificação *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="payment_reminder">Lembrete de Pagamento</SelectItem>
                      <SelectItem value="overdue_notice">Aviso de Atraso</SelectItem>
                      <SelectItem value="payment_confirmation">Confirmação de Pagamento</SelectItem>
                      <SelectItem value="credit_approval">Aprovação de Crédito</SelectItem>
                      <SelectItem value="custom">Personalizada</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="template">Modelo</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um modelo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="TPL-001">Lembrete de Pagamento</SelectItem>
                      <SelectItem value="TPL-002">Aviso de Atraso</SelectItem>
                      <SelectItem value="TPL-003">Confirmação de Pagamento</SelectItem>
                      <SelectItem value="TPL-004">Aprovação de Crédito</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recipients */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>Destinatários</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="recipients">Selecionar Destinatários *</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Escolha os destinatários" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos os Clientes</SelectItem>
                    <SelectItem value="active">Clientes Ativos</SelectItem>
                    <SelectItem value="overdue">Clientes em Atraso</SelectItem>
                    <SelectItem value="specific">Clientes Específicos</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Clientes Selecionados:</Label>
                <div className="max-h-40 overflow-y-auto border rounded-lg p-3 space-y-2">
                  {[
                    { id: "1", name: "João Silva Santos", email: "joao.silva@email.com" },
                    { id: "2", name: "Maria Santos Costa", email: "maria.santos@email.com" },
                    { id: "3", name: "Pedro Costa Ferreira", email: "pedro.costa@email.com" },
                    { id: "4", name: "Ana Ferreira Lima", email: "ana.ferreira@email.com" },
                    { id: "5", name: "Empresa ABC Lda", email: "contato@empresaabc.co.ao" },
                  ].map((client) => (
                    <div key={client.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={client.id}
                        checked={selectedClients.includes(client.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedClients([...selectedClients, client.id])
                          } else {
                            setSelectedClients(selectedClients.filter((id) => id !== client.id))
                          }
                        }}
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{client.name}</p>
                        <p className="text-xs text-muted-foreground">{client.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Scheduling */}
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox id="schedule" checked={isScheduled}  />
                <Label htmlFor="schedule">Agendar Envio</Label>
              </div>

              {isScheduled && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="schedule-date">Data de Envio</Label>
                    <input
                      id="schedule-date"
                      type="datetime-local"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      value={scheduleDate ? scheduleDate.toISOString().slice(0, 16) : ""}
                      onChange={(e) => setScheduleDate(new Date(e.target.value))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="repeat">Repetir</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Não repetir" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">Não repetir</SelectItem>
                        <SelectItem value="daily">Diariamente</SelectItem>
                        <SelectItem value="weekly">Semanalmente</SelectItem>
                        <SelectItem value="monthly">Mensalmente</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={handleSubmit}>Criar Notificação</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}