"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, Receipt, CreditCard, Calendar, DollarSign } from "lucide-react"

interface CreatePaymentModalProps {
  children?: React.ReactNode
  isOpen: boolean
  onClose: () => void
}

export function CreatePaymentModal({ children, isOpen, onClose }: CreatePaymentModalProps) {
  const [formData, setFormData] = useState({
    creditOperationId: "",
    amount: "",
    paymentMethod: "",
    paymentDate: new Date().toISOString().split("T")[0],
    reference: "",
    notes: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Creating payment:", formData)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Receipt className="w-5 h-5 text-primary" />
            <span>Registrar Pagamento</span>
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Credit Operation Selection */}
          <div className="space-y-2">
            <Label htmlFor="creditOperation">Operação de Crédito</Label>
            <Select
              value={formData.creditOperationId}
              onValueChange={(value) => setFormData({ ...formData, creditOperationId: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione a operação" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">
                  <div className="flex flex-col">
                    <span>João Silva - Kz 500.000</span>
                    <span className="text-xs text-muted-foreground">Parcela 3/12 - Vence em 15/01/2025</span>
                  </div>
                </SelectItem>
                <SelectItem value="2">
                  <div className="flex flex-col">
                    <span>Maria Santos - Kz 750.000</span>
                    <span className="text-xs text-muted-foreground">Parcela 8/24 - Vence em 20/01/2025</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Payment Amount */}
            <div className="space-y-2">
              <Label htmlFor="amount" className="flex items-center space-x-1">
                <DollarSign className="w-4 h-4" />
                <span>Valor do Pagamento (Kz)</span>
              </Label>
              <Input
                id="amount"
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="45000"
                required
              />
            </div>

            {/* Payment Date */}
            <div className="space-y-2">
              <Label htmlFor="paymentDate" className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>Data do Pagamento</span>
              </Label>
              <Input
                id="paymentDate"
                type="date"
                value={formData.paymentDate}
                onChange={(e) => setFormData({ ...formData, paymentDate: e.target.value })}
                required
              />
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-2">
            <Label htmlFor="paymentMethod" className="flex items-center space-x-1">
              <CreditCard className="w-4 h-4" />
              <span>Método de Pagamento</span>
            </Label>
            <Select
              value={formData.paymentMethod}
              onValueChange={(value) => setFormData({ ...formData, paymentMethod: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione o método" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="dinheiro">Dinheiro</SelectItem>
                <SelectItem value="transferencia">Transferência Bancária</SelectItem>
                <SelectItem value="multicaixa">Multicaixa Express</SelectItem>
                <SelectItem value="cheque">Cheque</SelectItem>
                <SelectItem value="cartao">Cartão de Débito/Crédito</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Payment Reference */}
          <div className="space-y-2">
            <Label htmlFor="reference">Referência/Comprovante</Label>
            <Input
              id="reference"
              value={formData.reference}
              onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
              placeholder="Número do comprovante, referência da transferência, etc."
            />
          </div>

          {/* Payment Breakdown Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Detalhamento do Pagamento</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Principal</p>
                  <p className="font-medium">Kz 35.000</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Juros</p>
                  <p className="font-medium">Kz 8.500</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Taxas</p>
                  <p className="font-medium">Kz 1.500</p>
                </div>
              </div>
              <div className="pt-2 border-t">
                <div className="flex justify-between">
                  <span className="font-medium">Total da Parcela:</span>
                  <span className="font-bold text-primary">Kz 45.000</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Document Upload */}
          <div className="space-y-2">
            <Label>Comprovante de Pagamento</Label>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-4">
              <div className="text-center">
                <Upload className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">Anexe o comprovante de pagamento</p>
                <Button type="button" variant="outline" size="sm">
                  Selecionar Arquivo
                </Button>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Observações</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Informações adicionais sobre o pagamento..."
              rows={3}
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onClose()}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              Registrar Pagamento
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
