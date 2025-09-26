"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { LayoutDashboard, Users, CreditCard, DollarSign, Bell, FileText, Settings, Menu, X, ArrowUpCircle } from "lucide-react"
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip"
import { Separator } from "@/components/ui/separator"

const navigation = [
  { group: "Gestão Principal", items: [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Clientes", href: "/clientes", icon: Users },
    { name: "Operações de Crédito", href: "/creditos", icon: CreditCard },
  ]},
  { group: "Financeiro", items: [
    { name: "Pagamentos", href: "/pagamentos", icon: DollarSign },
    { name: "Notificações", href: "/notificacoes", icon: Bell },
    { name: "Relatórios", href: "/relatorios", icon: FileText },
  ]},
  { group: "Configurações", items: [
    { name: "Configurações", href: "/configuracoes", icon: Settings },
  ]},
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <TooltipProvider>
      <div
        className={cn(
          "flex flex-col h-screen bg-sidebar border-r border-sidebar-border shadow-lg transition-all duration-500",
          isCollapsed ? "w-20" : "w-72",
        )}
      >
        <div className="flex items-center justify-between p-6 border-b border-sidebar-border">
          {!isCollapsed && (
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-sidebar-primary rounded-xl flex items-center justify-center shadow-md">
                <CreditCard className="w-6 h-6 text-sidebar-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-sidebar-foreground">Homesoft</h1>
                <p className="text-sm text-sidebar-foreground/70">Gestão de Crédito</p>
              </div>
            </div>
          )}
          <Button
            variant="ghost"
            size="lg"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-sidebar-foreground hover:bg-sidebar-accent hover:rotate-180 transition-all duration-500"
          >
            {isCollapsed ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5" />}
          </Button>
        </div>

        <ScrollArea className="flex-1 py-6 px-4">
          <nav className="space-y-6">
            {navigation.map((group, index) => (
              <div key={index}>
                {!isCollapsed && <p className="text-sm font-semibold text-sidebar-foreground/70 mb-3 px-2">{group.group}</p>}
                <div className="space-y-2">
                  {group.items.map((item) => {
                    const isActive = pathname === item.href
                    return (
                      <Tooltip key={item.name} delayDuration={100}>
                        <TooltipTrigger asChild>
                          <Link href={item.href}>
                            <Button
                              variant={isActive ? "default" : "ghost"}
                              className={cn(
                                "w-full justify-start text-left py-3 px-4 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-md focus:ring-2 focus:ring-sidebar-ring focus:scale-105",
                                isActive
                                  ? "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/95"
                                  : "text-sidebar-foreground hover:bg-sidebar-accent/80 hover:text-sidebar-accent-foreground",
                                isCollapsed && "justify-center px-0",
                              )}
                            >
                              <item.icon className={cn("w-5 h-5 transition-all duration-300 hover:rotate-12", !isCollapsed && "mr-4", isActive && "text-primary-foreground")} />
                              {!isCollapsed && <span className="text-md font-medium">{item.name}</span>}
                            </Button>
                          </Link>
                        </TooltipTrigger>
                        {isCollapsed && <TooltipContent side="right" className="py-2 px-4 rounded-lg shadow-lg">{item.name}</TooltipContent>}
                      </Tooltip>
                    )
                  })}
                </div>
                {index < navigation.length - 1 && <Separator className="my-4" />}
              </div>
            ))}
          </nav>
        </ScrollArea>

        {!isCollapsed && (
          <div className="p-6 border-t border-sidebar-border bg-sidebar-accent/20">
            <Button variant="outline" className="w-full flex items-center space-x-2 hover:bg-sidebar-primary hover:text-sidebar-primary-foreground transition-all duration-300">
              <ArrowUpCircle className="w-5 h-5" />
              <span>Atualizar Plano</span>
            </Button>
          </div>
        )}
      </div>
    </TooltipProvider>
  )
}