"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Apple, LogOut, Wallet, Utensils, ClipboardList } from "lucide-react"
import { WalletSection } from "@/components/wallet-section"
import { MenuSection } from "@/components/menu-section"
import { OrdersSection } from "@/components/orders-section"

export function ParentDashboard() {
  const { user, logout } = useAuth()
  const [selectedChildId, setSelectedChildId] = useState(user?.children[0]?.id || "")

  if (!user) return null

  const selectedChild = user.children.find((c) => c.id === selectedChildId)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Apple className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">LancheKids</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-muted-foreground md:inline">
              Ola, {user.name.split(" ")[0]}
            </span>
            <Button variant="outline" size="sm" onClick={logout}>
              <LogOut className="mr-2 h-4 w-4" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {/* Child selector */}
        {user.children.length > 1 && (
          <div className="mb-6 flex flex-wrap gap-2">
            {user.children.map((child) => (
              <Button
                key={child.id}
                variant={selectedChildId === child.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedChildId(child.id)}
              >
                {child.name}
              </Button>
            ))}
          </div>
        )}

        {selectedChild && (
          <div className="mb-6 rounded-xl border border-border bg-card p-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                {selectedChild.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">{selectedChild.name}</h2>
                <p className="text-sm text-muted-foreground">{selectedChild.grade} - Codigo: {selectedChild.code}</p>
              </div>
            </div>
          </div>
        )}

        {/* Main Tabs */}
        <Tabs defaultValue="wallet">
          <TabsList className="w-full md:w-auto">
            <TabsTrigger value="wallet" className="gap-2">
              <Wallet className="h-4 w-4" />
              <span className="hidden sm:inline">Carteira</span>
            </TabsTrigger>
            <TabsTrigger value="menu" className="gap-2">
              <Utensils className="h-4 w-4" />
              <span className="hidden sm:inline">Cardapio</span>
            </TabsTrigger>
            <TabsTrigger value="orders" className="gap-2">
              <ClipboardList className="h-4 w-4" />
              <span className="hidden sm:inline">Pedidos</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="wallet" className="mt-6">
            <WalletSection childId={selectedChildId} parentId={user.id} />
          </TabsContent>

          <TabsContent value="menu" className="mt-6">
            <MenuSection childId={selectedChildId} childName={selectedChild?.name || ""} parentId={user.id} />
          </TabsContent>

          <TabsContent value="orders" className="mt-6">
            <OrdersSection parentId={user.id} childId={selectedChildId} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
