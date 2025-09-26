"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Upload, X, Calculator, User, Banknote } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

export function NewPaymentForm() {
  const [paymentDate, setPaymentDate] = useState<Date>()
  const [documents, setDocuments] = useState<File[]>([])
  const [amount, setAmount] = useState("")
  const [principal, setPrincipal] = useState("")
  const [interest, setInterest] = useState("")

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setDocuments((prev) => [...prev, ...files])
  }

  const removeDocument = (index: number) => {
    setDocuments((prev) => prev.filter((_, i) => i !== index))
  }

  const calculateBreakdown = () => {
    if (amount) {
      const totalAmount = Number.parseFloat(amount.replace(/,/g, ""))
      // Simple calculation - in real app this would come from the operation details
      const interestAmount = totalAmount * 0.2 // 20% interest
      const principalAmount = totalAmount - interestAmount
      setPrincipal(principalAmount.toLocaleString("pt-AO"))
      setInterest(interestAmount.toLocaleString("pt-AO"))
    }
  }

  return (
    <div className="space-y-6">
      {/* Operation Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <User className="w-5 h-5" />
            <span>Seleção da Operação</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="operation">Operação de Crédito *</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Selecione a operação" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="OP-2024-001">OP-2024-001 - João Silva Santos - 2.500.000 Kz</SelectItem>
                <SelectItem value="OP-2024-002">OP-2024-002 - Maria Santos Costa - 1.800.000 Kz</SelectItem>
                <SelectItem value="OP-2024-003">OP-2024-003 - Pedro Costa Ferreira - 3.200.000 Kz</SelectItem>
                <SelectItem value="OP-2024-005">OP-2024-005 - Empresa ABC Lda - 15.000.000 Kz</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Próximo Pagamento</Label>
              <p className="text-lg font-semibold text-primary">220.000 Kz</p>
              <p className="text-sm text-muted-foreground">Vencimento: 15/10/2024</p>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Valor em Atraso</Label>
              <p className="text-lg font-semibold text-red-600">0 Kz</p>
              <p className="text-sm text-muted-foreground">Sem atrasos</p>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Saldo Restante</Label>
              <p className="text-lg font-semibold text-orange-600">1.800.000 Kz</p>
              <p className="text-sm text-muted-foreground">9 parcelas restantes</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Banknote className="w-5 h-5" />
            <span>Detalhes do Pagamento</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="amount">Valor do Pagamento (Kz) *</Label>
              <Input
                id="amount"
                type="number"
                placeholder="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                onBlur={calculateBreakdown}
              />
            </div>
            <div>
              <Label htmlFor="paymentDate">Data do Pagamento *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !paymentDate && "text-muted-foreground",
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {paymentDate ? format(paymentDate, "dd/MM/yyyy") : "Selecione a data"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={paymentDate} onSelect={setPaymentDate} initialFocus />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="method">Método de Pagamento *</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o método" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">Dinheiro</SelectItem>
                  <SelectItem value="transfer">Transferência Bancária</SelectItem>
                  <SelectItem value="check">Cheque</SelectItem>
                  <SelectItem value="card">Cartão de Débito/Crédito</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="reference">Referência/Número *</Label>
              <Input id="reference" placeholder="Número da transação, cheque, etc." />
            </div>
          </div>

          <div>
            <Label htmlFor="notes">Observações</Label>
            <Textarea id="notes" placeholder="Observações adicionais sobre o pagamento..." />
          </div>
        </CardContent>
      </Card>

      {/* Payment Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calculator className="w-5 h-5" />
            <span>Detalhamento do Pagamento</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="principal">Principal (Kz)</Label>
              <Input id="principal" value={principal} onChange={(e) => setPrincipal(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="interest">Juros (Kz)</Label>
              <Input id="interest" value={interest} onChange={(e) => setInterest(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="fees">Taxas/Multas (Kz)</Label>
              <Input id="fees" placeholder="0" />
            </div>
          </div>

          <Button variant="outline" className="w-full bg-transparent" onClick={calculateBreakdown}>
            <Calculator className="w-4 h-4 mr-2" />
            Calcular Detalhamento Automático
          </Button>
        </CardContent>
      </Card>

      {/* Document Upload */}
      <Card>
        <CardHeader>
          <CardTitle>Comprovantes de Pagamento</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
            <Upload className="mx-auto h-12 w-12 text-muted-foreground/50" />
            <div className="mt-4">
              <Label htmlFor="documents" className="cursor-pointer">
                <span className="text-sm font-medium text-primary hover:text-primary/80">Clique para fazer upload</span>
                <span className="text-sm text-muted-foreground"> ou arraste os comprovantes aqui</span>
              </Label>
              <Input
                id="documents"
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
                onChange={handleFileUpload}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">PDF, JPG, PNG até 10MB cada</p>
          </div>

          {documents.length > 0 && (
            <div className="space-y-2">
              <Label>Comprovantes Selecionados:</Label>
              {documents.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                  <span className="text-sm">{file.name}</span>
                  <Button variant="ghost" size="sm" onClick={() => removeDocument(index)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-4">
        <Button variant="outline">Cancelar</Button>
        <Button variant="outline">Salvar Rascunho</Button>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Registrar Pagamento</Button>
      </div>
    </div>
  )
}
