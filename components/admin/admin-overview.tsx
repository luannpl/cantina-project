"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, GraduationCap, Utensils, ShoppingBag, DollarSign, Clock, CheckCircle } from "lucide-react"

interface Stats {
  totalParents: number
  totalChildren: number
  totalMenuItems: number
  activeMenuItems: number
  todayOrders: number
  todayRevenue: number
  pendingOrders: number
  deliveredOrders: number
}

export function AdminOverview() {
  const [stats, setStats] = useState<Stats | null>(null)

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then(setStats)
  }, [])

  if (!stats) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  const cards = [
    {
      title: "Responsaveis",
      value: stats.totalParents,
      icon: Users,
      description: "Cadastrados no sistema",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Alunos",
      value: stats.totalChildren,
      icon: GraduationCap,
      description: "Matriculados",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      title: "Itens no Cardapio",
      value: `${stats.activeMenuItems}/${stats.totalMenuItems}`,
      icon: Utensils,
      description: "Ativos / Total",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Pedidos Hoje",
      value: stats.todayOrders,
      icon: ShoppingBag,
      description: `${stats.pendingOrders} pendente(s)`,
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      title: "Receita do Dia",
      value: `R$ ${stats.todayRevenue.toFixed(2)}`,
      icon: DollarSign,
      description: "Total faturado hoje",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Entregas Hoje",
      value: stats.deliveredOrders,
      icon: CheckCircle,
      description: "Pedidos entregues",
      color: "text-success",
      bgColor: "bg-success/10",
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Visao Geral</h2>
        <p className="text-muted-foreground">Resumo do dia e metricas do sistema</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{card.title}</CardTitle>
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${card.bgColor}`}>
                <card.icon className={`h-5 w-5 ${card.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground">{card.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{card.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <Clock className="h-5 w-5 text-primary" />
            Resumo Rapido
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Badge variant="secondary" className="px-3 py-1.5 text-sm">
              {stats.pendingOrders} pedido(s) pendente(s)
            </Badge>
            <Badge variant="secondary" className="px-3 py-1.5 text-sm">
              {stats.activeMenuItems} itens ativos no cardapio
            </Badge>
            <Badge variant="secondary" className="px-3 py-1.5 text-sm">
              {stats.totalChildren} aluno(s) cadastrado(s)
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
