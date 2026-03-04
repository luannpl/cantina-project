"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Apple, ArrowLeft, Search, User, Wallet, Package, CheckCircle2, Clock } from "lucide-react"
import { toast } from "sonner"

interface ChildInfo {
  child: {
    id: string
    name: string
    grade: string
    code: string
  }
  parentName: string
  orders: {
    id: string
    items: { menuItemName: string; quantity: number; price: number }[]
    total: number
    status: string
    createdAt: string
  }[]
  balance: number
}

export function CantinaPanel({ onBack }: { onBack: () => void }) {
  const [code, setCode] = useState("")
  const [childInfo, setChildInfo] = useState<ChildInfo | null>(null)
  const [loading, setLoading] = useState(false)
  const [delivering, setDelivering] = useState<string | null>(null)

  const handleSearch = useCallback(async () => {
    if (!code.trim()) {
      toast.error("Digite o codigo do aluno")
      return
    }
    setLoading(true)
    setChildInfo(null)
    try {
      const res = await fetch(`/api/cantina?code=${encodeURIComponent(code.trim())}`)
      if (!res.ok) {
        toast.error("Aluno nao encontrado. Verifique o codigo.")
        return
      }
      const data = await res.json()
      setChildInfo(data)
    } catch {
      toast.error("Erro ao buscar aluno")
    } finally {
      setLoading(false)
    }
  }, [code])

  const handleDeliver = async (orderId: string) => {
    setDelivering(orderId)
    try {
      const res = await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, status: "entregue" }),
      })
      if (res.ok) {
        setChildInfo((prev) => {
          if (!prev) return prev
          return {
            ...prev,
            orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status: "entregue" } : o)),
          }
        })
        toast.success("Lanche entregue com sucesso!")
      }
    } catch {
      toast.error("Erro ao marcar entrega")
    } finally {
      setDelivering(null)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-primary">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-foreground/20">
              <Apple className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <span className="text-lg font-bold text-primary-foreground">Painel da Cantina</span>
              <p className="text-xs text-primary-foreground/70">Escola Ficticia ABC</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onBack}
            className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            <ArrowLeft className="mr-1 h-4 w-4" />
            Voltar
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8">
        {/* Search */}
        <Card className="mb-8 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Search className="h-5 w-5 text-primary" />
              Identificar Aluno
            </CardTitle>
            <CardDescription>
              Digite o codigo de identificacao do aluno para visualizar seus pedidos e realizar a entrega.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <div className="flex-1">
                <Label htmlFor="code" className="sr-only">Codigo do aluno</Label>
                <Input
                  id="code"
                  placeholder="Ex: ALU-2024-001"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="text-lg"
                />
              </div>
              <Button onClick={handleSearch} disabled={loading} size="lg">
                {loading ? "Buscando..." : "Buscar"}
              </Button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <p className="text-xs text-muted-foreground">Codigos de teste:</p>
              {["ALU-2024-001", "ALU-2024-002", "ALU-2024-003"].map((c) => (
                <button
                  key={c}
                  onClick={() => setCode(c)}
                  className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground transition-colors hover:bg-primary/10"
                >
                  {c}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Student info */}
        {childInfo && (
          <div className="flex flex-col gap-6">
            {/* Student card */}
            <Card className="border-primary/20">
              <CardContent className="pt-6">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
                    {childInfo.child.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-foreground">{childInfo.child.name}</h2>
                    <p className="text-sm text-muted-foreground">{childInfo.child.grade}</p>
                    <p className="text-xs text-muted-foreground">
                      <User className="mr-1 inline h-3 w-3" />
                      Responsavel: {childInfo.parentName}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-primary/5 px-4 py-3">
                    <Wallet className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Saldo</p>
                      <p className="text-lg font-bold text-primary">R$ {childInfo.balance.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Orders */}
            <div>
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
                <Package className="h-5 w-5 text-primary" />
                Pedidos de Hoje
              </h3>
              {childInfo.orders.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <p className="text-muted-foreground">Nenhum pedido para hoje</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="flex flex-col gap-4">
                  {childInfo.orders.map((order) => (
                    <Card key={order.id} className={order.status === "entregue" ? "opacity-60" : ""}>
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-sm text-foreground">Pedido #{order.id.slice(-6)}</CardTitle>
                          <Badge variant={order.status === "entregue" ? "secondary" : order.status === "pronto" ? "default" : "outline"}>
                            {order.status === "entregue" ? (
                              <><CheckCircle2 className="mr-1 h-3 w-3" /> Entregue</>
                            ) : order.status === "pronto" ? (
                              <><Package className="mr-1 h-3 w-3" /> Pronto</>
                            ) : (
                              <><Clock className="mr-1 h-3 w-3" /> Pendente</>
                            )}
                          </Badge>
                        </div>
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
                          <div className="flex items-center justify-between border-t border-border pt-3">
                            <span className="font-semibold text-foreground">Total: R$ {order.total.toFixed(2)}</span>
                            {order.status !== "entregue" && (
                              <Button
                                size="sm"
                                onClick={() => handleDeliver(order.id)}
                                disabled={delivering === order.id}
                              >
                                <CheckCircle2 className="mr-1 h-4 w-4" />
                                {delivering === order.id ? "Entregando..." : "Marcar como Entregue"}
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
