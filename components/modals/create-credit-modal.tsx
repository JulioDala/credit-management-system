"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CreditCard, Calculator, Calendar, Percent, DollarSign } from "lucide-react"

interface CreateCreditModalProps {
  children?: React.ReactNode
  isOpen: boolean
  onClose: () => void
}

export function CreateCreditModal({ children, isOpen, onClose }: CreateCreditModalProps) {
  const [formData, setFormData] = useState({
    clientId: "",
    amount: "",
    interestRate: "2.5",
    installments: "12",
    purpose: "",
    guarantees: "",
  })

  const calculateInstallment = () => {
    const amount = Number.parseFloat(formData.amount) || 0
    const rate = Number.parseFloat(formData.interestRate) / 100
    const months = Number.parseInt(formData.installments) || 1

    if (amount > 0 && rate > 0) {
      const monthlyRate = rate / 12
      const installment =
        (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1)
      return installment.toFixed(2)
    }
    return "0.00"
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Creating credit operation:", formData)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <CreditCard className="w-5 h-5 text-primary" />
            <span>Nova Operação de Crédito</span>
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Client Selection */}
          <div className="space-y-2">
            <Label htmlFor="client">Cliente</Label>
            <Select value={formData.clientId} onValueChange={(value) => setFormData({ ...formData, clientId: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione um cliente" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">João Silva - 000000000LA000</SelectItem>
                <SelectItem value="2">Maria Santos - 111111111LA111</SelectItem>
                <SelectItem value="3">Empresa ABC Ltda - 5000000001</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Credit Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center space-x-2">
                <DollarSign className="w-5 h-5" />
                <span>Detalhes do Crédito</span>
              </h3>

              <div className="space-y-2">
                <Label htmlFor="amount">Valor do Crédito (Kz)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="500000"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="interestRate" className="flex items-center space-x-1">
                  <Percent className="w-4 h-4" />
                  <span>Taxa de Juros (% ao mês)</span>
                </Label>
                <Input
                  id="interestRate"
                  type="number"
                  step="0.1"
                  value={formData.interestRate}
                  onChange={(e) => setFormData({ ...formData, interestRate: e.target.value })}
                  placeholder="2.5"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="installments" className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>Número de Parcelas</span>
                </Label>
                <Select
                  value={formData.installments}
                  onValueChange={(value) => setFormData({ ...formData, installments: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[6, 12, 18, 24, 36, 48].map((months) => (
                      <SelectItem key={months} value={months.toString()}>
                        {months} meses
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="purpose">Finalidade do Crédito</Label>
                <Select
                  value={formData.purpose}
                  onValueChange={(value) => setFormData({ ...formData, purpose: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a finalidade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="capital-giro">Capital de Giro</SelectItem>
                    <SelectItem value="investimento">Investimento</SelectItem>
                    <SelectItem value="pessoal">Crédito Pessoal</SelectItem>
                    <SelectItem value="veiculo">Financiamento de Veículo</SelectItem>
                    <SelectItem value="imovel">Financiamento Imobiliário</SelectItem>
                    <SelectItem value="outros">Outros</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Calculation Summary */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center space-x-2">
                <Calculator className="w-5 h-5" />
                <span>Resumo da Operação</span>
              </h3>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Cálculo Automático</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Valor Principal:</span>
                      <span className="font-medium">
                        Kz {Number.parseFloat(formData.amount || "0").toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Taxa de Juros:</span>
                      <span className="font-medium">{formData.interestRate}% a.m.</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Prazo:</span>
                      <span className="font-medium">{formData.installments} meses</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Parcela Mensal:</span>
                      <span className="font-bold text-primary">
                        Kz {Number.parseFloat(calculateInstallment()).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Valor Total:</span>
                      <span className="font-bold">
                        Kz{" "}
                        {(
                          Number.parseFloat(calculateInstallment()) * Number.parseInt(formData.installments || "1")
                        ).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-2">
                <Label htmlFor="guarantees">Garantias</Label>
                <Select
                  value={formData.guarantees}
                  onValueChange={(value) => setFormData({ ...formData, guarantees: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Tipo de garantia" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="aval">Aval</SelectItem>
                    <SelectItem value="fianca">Fiança</SelectItem>
                    <SelectItem value="penhor">Penhor</SelectItem>
                    <SelectItem value="hipoteca">Hipoteca</SelectItem>
                    <SelectItem value="sem-garantia">Sem Garantia</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onClose()}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              Criar Operação
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
