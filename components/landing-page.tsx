"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Apple, CreditCard, ShieldCheck, Utensils, Leaf, Users, Lock } from "lucide-react"

export function LandingPage({ onOpenCantina }: { onOpenCantina: () => void }) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Apple className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">LancheKids</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login/admin">
              <Button variant="ghost" size="sm">
                <Lock className="mr-2 h-4 w-4" />
                <span className="hidden sm:inline">Admin</span>
              </Button>
            </Link>
            <Button variant="outline" size="sm" onClick={onOpenCantina}>
              <Utensils className="mr-2 h-4 w-4" />
              Painel Cantina
            </Button>
            <Link href="/login">
              <Button size="sm">Entrar</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
            <Leaf className="h-4 w-4" />
            Alimentacao saudavel para seu filho
          </div>
          <h1 className="mx-auto max-w-3xl text-balance text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
            Cantina escolar inteligente e saudavel
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Controle a alimentacao do seu filho na escola. Adicione creditos na carteira digital,
            escolha os lanches do cardapio e acompanhe tudo pelo celular.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/login">
              <Button size="lg" className="text-base">
                Acessar Minha Conta
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-base" onClick={onOpenCantina}>
              <Utensils className="mr-2 h-4 w-4" />
              Painel da Cantina
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border bg-card px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-foreground">Como funciona</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
            Um sistema completo para gerenciar os lanches escolares do seu filho com seguranca e praticidade.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <Card className="border-border">
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <CreditCard className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-foreground">Carteira Digital</CardTitle>
                <CardDescription>
                  Adicione creditos na conta do seu filho de forma rapida e segura. Acompanhe o saldo e o historico de transacoes.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/20">
                  <Leaf className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-foreground">Cardapio Saudavel</CardTitle>
                <CardDescription>
                  Escolha entre opcoes nutritivas e balanceadas. Todos os itens sao preparados pensando na saude das criancas.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-foreground">Identificacao Segura</CardTitle>
                <CardDescription>
                  Cada crianca possui um codigo unico. Na cantina, basta se identificar para receber o lanche encomendado.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 py-16">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-12 text-center">
          <div>
            <p className="text-3xl font-bold text-primary">500+</p>
            <p className="mt-1 text-sm text-muted-foreground">Alunos cadastrados</p>
          </div>
          <div className="h-12 w-px bg-border" />
          <div>
            <p className="text-3xl font-bold text-primary">100%</p>
            <p className="mt-1 text-sm text-muted-foreground">Cardapio saudavel</p>
          </div>
          <div className="h-12 w-px bg-border" />
          <div>
            <p className="text-3xl font-bold text-primary">98%</p>
            <p className="mt-1 text-sm text-muted-foreground">Satisfacao dos pais</p>
          </div>
          <div className="h-12 w-px bg-border" />
          <div>
            <p className="text-3xl font-bold text-primary">
              <Users className="inline h-7 w-7" />
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Escola Ficticia ABC</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card px-4 py-8">
        <div className="mx-auto max-w-6xl text-center text-sm text-muted-foreground">
          <p>LancheKids - Cantina Escolar Inteligente - Escola Ficticia ABC</p>
          <p className="mt-1">Sistema demonstrativo. Dados ficticios para fins de apresentacao.</p>
        </div>
      </footer>
    </div>
  )
}
