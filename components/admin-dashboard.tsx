"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Apple, LayoutDashboard, Utensils, Users, GraduationCap, LogOut } from "lucide-react"
import { AdminOverview } from "@/components/admin/admin-overview"
import { AdminMenuManager } from "@/components/admin/admin-menu-manager"
import { AdminParentsManager } from "@/components/admin/admin-parents-manager"
import { AdminChildrenManager } from "@/components/admin/admin-children-manager"

export function AdminDashboard() {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Apple className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold leading-tight text-foreground">LancheKids</span>
              <span className="text-xs text-muted-foreground">Painel Administrativo</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-foreground">{user?.name}</p>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </div>
            <Button variant="outline" size="sm" onClick={logout}>
              <LogOut className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Sair</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-7xl px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col gap-6">
          <TabsList className="w-full justify-start overflow-x-auto">
            <TabsTrigger value="overview" className="gap-2">
              <LayoutDashboard className="h-4 w-4" />
              <span className="hidden sm:inline">Visao Geral</span>
            </TabsTrigger>
            <TabsTrigger value="menu" className="gap-2">
              <Utensils className="h-4 w-4" />
              <span className="hidden sm:inline">Cardapio</span>
            </TabsTrigger>
            <TabsTrigger value="parents" className="gap-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Responsaveis</span>
            </TabsTrigger>
            <TabsTrigger value="children" className="gap-2">
              <GraduationCap className="h-4 w-4" />
              <span className="hidden sm:inline">Alunos</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <AdminOverview />
          </TabsContent>

          <TabsContent value="menu">
            <AdminMenuManager />
          </TabsContent>

          <TabsContent value="parents">
            <AdminParentsManager />
          </TabsContent>

          <TabsContent value="children">
            <AdminChildrenManager />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
