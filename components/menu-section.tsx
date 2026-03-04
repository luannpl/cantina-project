"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Leaf, ShoppingCart, Plus, Minus, Utensils, AlertTriangle } from "lucide-react"
import { toast } from "sonner"
import Image from "next/image"

interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
  healthy: boolean
  allergens: string[]
}

interface CartItem {
  menuItem: MenuItem
  quantity: number
}

const categoryLabels: Record<string, string> = {
  principal: "Pratos Principais",
  acompanhamento: "Acompanhamentos",
  bebida: "Bebidas",
  sobremesa: "Sobremesas",
}

const categoryOrder = ["principal", "bebida", "sobremesa", "acompanhamento"]

export function MenuSection({
  childId,
  childName,
  parentId,
}: {
  childId: string
  childName: string
  parentId: string
}) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [orderDialogOpen, setOrderDialogOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    async function fetchMenu() {
      setLoading(true)
      try {
        const res = await fetch("/api/menu")
        const data = await res.json()
        setMenuItems(data)
      } catch {
        toast.error("Erro ao carregar cardapio")
      } finally {
        setLoading(false)
      }
    }
    fetchMenu()
  }, [])

  const addToCart = useCallback((item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItem.id === item.id)
      if (existing) {
        return prev.map((c) => (c.menuItem.id === item.id ? { ...c, quantity: c.quantity + 1 } : c))
      }
      return [...prev, { menuItem: item, quantity: 1 }]
    })
  }, [])

  const removeFromCart = useCallback((itemId: string) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItem.id === itemId)
      if (existing && existing.quantity > 1) {
        return prev.map((c) => (c.menuItem.id === itemId ? { ...c, quantity: c.quantity - 1 } : c))
      }
      return prev.filter((c) => c.menuItem.id !== itemId)
    })
  }, [])

  const cartTotal = cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const handleOrder = async () => {
    if (cart.length === 0) return
    setSubmitting(true)
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          parentId,
          childId,
          childName,
          items: cart.map((c) => ({
            menuItemId: c.menuItem.id,
            menuItemName: c.menuItem.name,
            quantity: c.quantity,
            price: c.menuItem.price,
          })),
          total: cartTotal,
          date: new Date().toISOString().split("T")[0],
        }),
      })
      if (res.ok) {
        setCart([])
        setOrderDialogOpen(false)
        toast.success("Pedido realizado com sucesso! O lanche estara pronto na cantina.")
      } else {
        const err = await res.json()
        toast.error(err.error || "Erro ao realizar pedido")
      }
    } catch {
      toast.error("Erro ao realizar pedido")
    } finally {
      setSubmitting(false)
    }
  }

  const grouped = categoryOrder
    .map((cat) => ({
      category: cat,
      label: categoryLabels[cat] || cat,
      items: menuItems.filter((m) => m.category === cat),
    }))
    .filter((g) => g.items.length > 0)

  const getCartQuantity = (itemId: string) => {
    return cart.find((c) => c.menuItem.id === itemId)?.quantity || 0
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Cart bar */}
      {cartCount > 0 && (
        <div className="sticky top-0 z-10 flex items-center justify-between rounded-xl border border-primary/20 bg-primary/5 p-4 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <ShoppingCart className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-foreground">
              {cartCount} {cartCount === 1 ? "item" : "itens"} no carrinho
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold text-primary">R$ {cartTotal.toFixed(2)}</span>
            <Button size="sm" onClick={() => setOrderDialogOpen(true)}>
              Finalizar Pedido
            </Button>
          </div>
        </div>
      )}

      {loading ? (
        <p className="py-12 text-center text-muted-foreground">Carregando cardapio...</p>
      ) : (
        grouped.map((group) => (
          <div key={group.category}>
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
              <Utensils className="h-5 w-5 text-primary" />
              {group.label}
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {group.items.map((item) => {
                const qty = getCartQuantity(item.id)
                return (
                  <Card key={item.id} className="overflow-hidden border-border">
                    <div className="relative h-40 w-full">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                      {item.healthy && (
                        <div className="absolute top-2 left-2 flex items-center gap-1 rounded-full bg-primary px-2 py-1 text-xs font-medium text-primary-foreground">
                          <Leaf className="h-3 w-3" />
                          Saudavel
                        </div>
                      )}
                    </div>
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-base text-foreground">{item.name}</CardTitle>
                        <span className="shrink-0 text-lg font-bold text-primary">
                          R$ {item.price.toFixed(2)}
                        </span>
                      </div>
                      <CardDescription className="line-clamp-2">{item.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {item.allergens.map((a) => (
                            <Badge key={a} variant="outline" className="text-xs">
                              <AlertTriangle className="mr-1 h-3 w-3" />
                              {a}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-2">
                          {qty > 0 && (
                            <>
                              <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => removeFromCart(item.id)}>
                                <Minus className="h-4 w-4" />
                              </Button>
                              <span className="w-6 text-center text-sm font-semibold text-foreground">{qty}</span>
                            </>
                          )}
                          <Button size="icon" className="h-8 w-8" onClick={() => addToCart(item)}>
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        ))
      )}

      {/* Order confirmation dialog */}
      <Dialog open={orderDialogOpen} onOpenChange={setOrderDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Pedido</DialogTitle>
            <DialogDescription>
              Pedido para {childName} - sera debitado da carteira.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-3">
            {cart.map((c) => (
              <div key={c.menuItem.id} className="flex items-center justify-between text-sm">
                <span className="text-foreground">
                  {c.quantity}x {c.menuItem.name}
                </span>
                <span className="font-medium text-foreground">R$ {(c.menuItem.price * c.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-border pt-3">
              <span className="font-semibold text-foreground">Total</span>
              <span className="text-lg font-bold text-primary">R$ {cartTotal.toFixed(2)}</span>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOrderDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleOrder} disabled={submitting}>
              {submitting ? "Processando..." : "Confirmar Pedido"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
