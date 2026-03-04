"use client"

import { useState, useEffect, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ClipboardList, RefreshCw } from "lucide-react"
import { toast } from "sonner"

interface OrderItem {
  menuItemId: string
  menuItemName: string
  quantity: number
  price: number
}

interface Order {
  id: string
  parentId: string
  childId: string
  childName: string
  items: OrderItem[]
  total: number
  date: string
  status: "pendente" | "pronto" | "entregue" | "cancelado"
  createdAt: string
}

const statusMap: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  pendente: { label: "Pendente", variant: "outline" },
  pronto: { label: "Pronto", variant: "default" },
  entregue: { label: "Entregue", variant: "secondary" },
  cancelado: { label: "Cancelado", variant: "destructive" },
}

export function OrdersSection({ parentId, childId }: { parentId: string; childId: string }) {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  const fetchOrders = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/orders?parentId=${parentId}`)
      const data = await res.json()
      const filtered = data.filter((o: Order) => o.childId === childId)
      setOrders(filtered)
    } catch {
      toast.error("Erro ao carregar pedidos")
    } finally {
      setLoading(false)
    }
  }, [parentId, childId])

  useEffect(() => {
    fetchOrders()
  }, [fetchOrders])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <ClipboardList className="h-5 w-5 text-primary" />
          Historico de Pedidos
        </h3>
        <Button variant="outline" size="sm" onClick={fetchOrders} disabled={loading}>
          <RefreshCw className={`mr-1 h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          Atualizar
        </Button>
      </div>

      {loading ? (
        <p className="py-12 text-center text-sm text-muted-foreground">Carregando...</p>
      ) : orders.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">Nenhum pedido encontrado</p>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order) => {
            const st = statusMap[order.status] || statusMap.pendente
            return (
              <Card key={order.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-foreground">
                      Pedido #{order.id.slice(-6)}
                    </CardTitle>
                    <Badge variant={st.variant}>{st.label}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {new Date(order.createdAt).toLocaleDateString("pt-BR", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-2">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">
                          {item.quantity}x {item.menuItemName}
                        </span>
                        <span className="text-foreground">R$ {(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                    <div className="flex items-center justify-between border-t border-border pt-2">
                      <span className="text-sm font-semibold text-foreground">Total</span>
                      <span className="font-bold text-primary">R$ {order.total.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
