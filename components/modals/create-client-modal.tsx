"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Upload, User, Building2, Phone, Mail, MapPin, FileText } from "lucide-react"

interface CreateClientModalProps {
  children?: React.ReactNode,
  isOpen: boolean
  onClose: () => void
}

export function CreateClientModal({ children, isOpen, onClose }: CreateClientModalProps) {
  const [clientType, setClientType] = useState<"individual" | "company">("individual")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    document: "",
    notes: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Creating client:", formData)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <User className="w-5 h-5 text-primary" />
            <span>Novo Cliente</span>
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Client Type Selection */}
          <div className="grid grid-cols-2 gap-4">
            <Card
              className={`cursor-pointer transition-all ${clientType === "individual" ? "ring-2 ring-primary bg-primary/5" : "hover:bg-muted/50"}`}
              onClick={() => setClientType("individual")}
            >
              <CardContent className="flex items-center justify-center p-6">
                <div className="text-center">
                  <User className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="font-medium">Pessoa Física</p>
                </div>
              </CardContent>
            </Card>
            <Card
              className={`cursor-pointer transition-all ${clientType === "company" ? "ring-2 ring-primary bg-primary/5" : "hover:bg-muted/50"}`}
              onClick={() => setClientType("company")}
            >
              <CardContent className="flex items-center justify-center p-6">
                <div className="text-center">
                  <Building2 className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="font-medium">Pessoa Jurídica</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">{clientType === "individual" ? "Nome Completo" : "Razão Social"}</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder={clientType === "individual" ? "João Silva" : "Empresa Ltda"}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="document">{clientType === "individual" ? "Bilhete de Identidade" : "NIF"}</Label>
              <Input
                id="document"
                value={formData.document}
                onChange={(e) => setFormData({ ...formData, document: e.target.value })}
                placeholder={clientType === "individual" ? "000000000LA000" : "5000000000"}
                required
              />
            </div>
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center space-x-1">
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="cliente@email.com"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center space-x-1">
                <Phone className="w-4 h-4" />
                <span>Telefone</span>
              </Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+244 900 000 000"
                required
              />
            </div>
          </div>

          {/* Address */}
          <div className="space-y-2">
            <Label htmlFor="address" className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>Endereço</span>
            </Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Rua, Bairro, Município, Província"
              required
            />
          </div>

          {/* Document Upload */}
          <div className="space-y-2">
            <Label className="flex items-center space-x-1">
              <FileText className="w-4 h-4" />
              <span>Documentos</span>
            </Label>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6">
              <div className="text-center">
                <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">Arraste arquivos aqui ou clique para selecionar</p>
                <Button type="button" variant="outline" size="sm">
                  Selecionar Arquivos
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
              placeholder="Informações adicionais sobre o cliente..."
              rows={3}
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onClose()}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              Criar Cliente
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
