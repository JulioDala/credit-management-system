"use client"

import { Bell, Search, User, Home, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb"

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between px-6 py-5 bg-gradient-to-r from-background to-secondary/20 border-b border-border shadow-md">
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <CreditCard className="w-6 h-6 text-primary" />
          <span className="text-lg font-bold text-foreground">Homesoft Crédito</span>
        </div>
      </div>

      <div className="flex items-center space-x-6 flex-1 justify-center max-w-xl">
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
          <Input placeholder="Pesquisar clientes, créditos, pagamentos..." className="pl-12 pr-4 py-3 rounded-lg bg-muted/30 shadow-sm focus:shadow-lg focus:scale-[1.02] transition-all duration-300" />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <ThemeToggle />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="lg" className="relative hover:scale-105 hover:shadow-md transition-all duration-300">
              <Bell className="w-5 h-5" />
              <Badge variant="destructive" className="absolute -top-2 -right-2 w-6 h-6 text-sm flex items-center justify-center rounded-full">
                3
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-96 p-4 animate-in fade-in-20 zoom-in-95 duration-300">
            <DropdownMenuLabel className="text-lg">Notificações</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="py-3 hover:bg-accent/70 transition-colors duration-300">
              <div className="flex flex-col space-y-1">
                <p className="text-md font-semibold">Pagamento em atraso</p>
                <p className="text-sm text-muted-foreground">Cliente João Silva - Vencimento: 15/09/2025</p>
              </div>
            </DropdownMenuItem>
            {/* Mais itens semelhantes */}
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="lg" className="flex items-center space-x-3 hover:bg-accent/30 hover:shadow-md transition-all duration-300">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-sm">
                <User className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-md font-semibold">Júlio Filipe</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="p-4 animate-in fade-in-20 zoom-in-95 duration-300">
            <DropdownMenuLabel className="text-lg">Minha Conta</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="py-2 hover:bg-accent/70 transition-colors duration-300">Perfil</DropdownMenuItem>
            {/* Mais itens */}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}