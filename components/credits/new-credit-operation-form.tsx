"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Calculator, User, CreditCard } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

export function NewCreditOperationForm() {
  const [startDate, setStartDate] = useState<Date>()
  const [amount, setAmount] = useState("")
  const [interestRate, setInterestRate] = useState("")
  const [term, setTerm] = useState("")
  const [calculatedPayment, setCalculatedPayment] = useState("")

  // Simple payment calculation
  const calculatePayment = () => {
    if (amount && interestRate && term) {
      const principal = Number.parseFloat(amount.replace(/,/g, ""))
      const monthlyRate = Number.parseFloat(interestRate) / 100 / 12
      const numPayments = Number.parseInt(term)

      if (monthlyRate > 0) {
        const payment =
          (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
          (Math.pow(1 + monthlyRate, numPayments) - 1)
        setCalculatedPayment(payment.toLocaleString("pt-AO"))
      } else {
        setCalculatedPayment((principal / numPayments).toLocaleString("pt-AO"))
      }
    }
  }

  return (
    <div className="space-y-6">
      {/* Client Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <User className="w-5 h-5" />
            <span>Seleção do Cliente</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="client">Cliente *</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Selecione o cliente" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">João Silva Santos - 004567890LA041</SelectItem>
                <SelectItem value="2">Maria Santos Costa - 005678901LA042</SelectItem>
                <SelectItem value="3">Pedro Costa Ferreira - 006789012LA043</SelectItem>
                <SelectItem value="4">Ana Ferreira Lima - 007890123LA044</SelectItem>
                <SelectItem value="5">Empresa ABC Lda - 5417000001</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Limite de Crédito Disponível</Label>
              <p className="text-lg font-semibold text-green-600">2.500.000 Kz</p>
            </div>
            <div>
              <Label>Dívida Atual</Label>
              <p className="text-lg font-semibold text-red-600">0 Kz</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Operation Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CreditCard className="w-5 h-5" />
            <span>Detalhes da Operação</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="amount">Valor do Crédito (Kz) *</Label>
              <Input
                id="amount"
                type="number"
                placeholder="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                onBlur={calculatePayment}
              />
            </div>
            <div>
              <Label htmlFor="interestRate">Taxa de Juros (% a.a.) *</Label>
              <Input
                id="interestRate"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
                onBlur={calculatePayment}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="term">Prazo (meses) *</Label>
              <Input
                id="term"
                type="number"
                placeholder="12"
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                onBlur={calculatePayment}
              />
            </div>
            <div>
              <Label htmlFor="startDate">Data de Início *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn("w-full justify-start text-left font-normal", !startDate && "text-muted-foreground")}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {startDate ? format(startDate, "dd/MM/yyyy") : "Selecione a data"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={startDate} onSelect={setStartDate} initialFocus />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div>
            <Label htmlFor="purpose">Finalidade do Crédito</Label>
            <Textarea id="purpose" placeholder="Descreva a finalidade do crédito..." />
          </div>
        </CardContent>
      </Card>

      {/* Payment Calculation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calculator className="w-5 h-5" />
            <span>Cálculo de Pagamentos</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <p className="text-sm font-medium text-muted-foreground">Pagamento Mensal</p>
              <p className="text-2xl font-bold text-primary">{calculatedPayment || "0"} Kz</p>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <p className="text-sm font-medium text-muted-foreground">Total de Juros</p>
              <p className="text-2xl font-bold text-orange-600">
                {calculatedPayment && term
                  ? (
                      Number.parseFloat(calculatedPayment.replace(/,/g, "")) * Number.parseInt(term) -
                      Number.parseFloat(amount.replace(/,/g, "") || "0")
                    ).toLocaleString("pt-AO")
                  : "0"}{" "}
                Kz
              </p>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <p className="text-sm font-medium text-muted-foreground">Total a Pagar</p>
              <p className="text-2xl font-bold text-red-600">
                {calculatedPayment && term
                  ? (Number.parseFloat(calculatedPayment.replace(/,/g, "")) * Number.parseInt(term)).toLocaleString(
                      "pt-AO",
                    )
                  : "0"}{" "}
                Kz
              </p>
            </div>
          </div>

          <Button variant="outline" className="w-full bg-transparent" onClick={calculatePayment}>
            <Calculator className="w-4 h-4 mr-2" />
            Recalcular Pagamentos
          </Button>
        </CardContent>
      </Card>

      {/* Guarantees and Collateral */}
      <Card>
        <CardHeader>
          <CardTitle>Garantias e Avais</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="guaranteeType">Tipo de Garantia</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Selecione o tipo de garantia" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Sem Garantia</SelectItem>
                <SelectItem value="personal">Fiança Pessoal</SelectItem>
                <SelectItem value="real">Garantia Real</SelectItem>
                <SelectItem value="bank">Garantia Bancária</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="guaranteeDetails">Detalhes da Garantia</Label>
            <Textarea id="guaranteeDetails" placeholder="Descreva os detalhes da garantia..." />
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-4">
        <Button variant="outline">Cancelar</Button>
        <Button variant="outline">Salvar Rascunho</Button>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Criar Operação</Button>
      </div>
    </div>
  )
}
