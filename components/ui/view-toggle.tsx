"use client"

import { Button } from "@/components/ui/button"
import { Table, LayoutGrid } from "lucide-react"

interface ViewToggleProps {
  view: "table" | "cards"
  onViewChange: (view: "table" | "cards") => void
}

export function ViewToggle({ view, onViewChange }: ViewToggleProps) {
  return (
    <div className="flex items-center rounded-lg border bg-background p-1">
      <Button
        variant={view === "table" ? "default" : "ghost"}
        size="sm"
        onClick={() => onViewChange("table")}
        className="h-8 px-3"
      >
        <Table className="w-4 h-4 mr-2" />
        Tabela
      </Button>
      <Button
        variant={view === "cards" ? "default" : "ghost"}
        size="sm"
        onClick={() => onViewChange("cards")}
        className="h-8 px-3"
      >
        <LayoutGrid className="w-4 h-4 mr-2" />
        Cards
      </Button>
    </div>
  )
}
