"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Wallet, Plus, ArrowUpRight, ArrowDownRight, RefreshCw } from "lucide-react"
import { toast } from "sonner"

interface WalletData {
  childId: string
  balance: number
  transactions: {
    id: string
    type: "credito" | "debito"
    amount: number
    description: string
    createdAt: string
  }[]
}

export function WalletSection({ childId, parentId }: { childId: string; parentId: string }) {
  const [wallet, setWallet] = useState<WalletData | null>(null)
  const [loading, setLoading] = useState(true)
  const [amount, setAmount] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const fetchWallet = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/wallet?childId=${childId}`)
      const data = await res.json()
      setWallet(data)
    } catch {
      toast.error("Erro ao carregar carteira")
    } finally {
      setLoading(false)
    }
  }, [childId])

  useEffect(() => {
    fetchWallet()
  }, [fetchWallet])

  const handleAddCredits = async () => {
    const value = parseFloat(amount)
    if (!value || value <= 0) {
      toast.error("Informe um valor valido")
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch("/api/wallet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ childId, parentId, amount: value }),
      })
      if (res.ok) {
        const data = await res.json()
        setWallet(data)
        setAmount("")
        setDialogOpen(false)
        toast.success(`R$ ${value.toFixed(2)} adicionados com sucesso!`)
      }
    } catch {
      toast.error("Erro ao adicionar creditos")
    } finally {
      setSubmitting(false)
    }
  }

  const quickAmounts = [20, 50, 100]

  return (
    <div className="flex flex-col gap-6">
      {/* Balance Card */}
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader className="pb-2">
          <CardDescription className="text-primary/70">Saldo disponivel</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-baseline gap-1">
              <span className="text-sm font-medium text-primary/70">R$</span>
              <span className="text-4xl font-bold text-primary">
                {loading ? "..." : wallet?.balance.toFixed(2)}
              </span>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={fetchWallet} disabled={loading}>
                <RefreshCw className={`mr-1 h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                Atualizar
              </Button>
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus className="mr-1 h-4 w-4" />
                    Adicionar creditos
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Adicionar creditos</DialogTitle>
                    <DialogDescription>
                      Escolha um valor rapido ou digite o valor desejado para adicionar a carteira.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex flex-col gap-4">
                    <div className="flex gap-2">
                      {quickAmounts.map((q) => (
                        <Button
                          key={q}
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => setAmount(q.toString())}
                        >
                          R$ {q}
                        </Button>
                      ))}
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="amount">Outro valor</Label>
                      <Input
                        id="amount"
                        type="number"
                        min="1"
                        step="0.01"
                        placeholder="0,00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleAddCredits} disabled={submitting || !amount}>
                      {submitting ? "Processando..." : `Adicionar R$ ${parseFloat(amount || "0").toFixed(2)}`}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transactions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <Wallet className="h-5 w-5" />
            Historico de transacoes
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="py-8 text-center text-sm text-muted-foreground">Carregando...</p>
          ) : wallet?.transactions.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">Nenhuma transacao encontrada</p>
          ) : (
            <div className="flex flex-col gap-3">
              {wallet?.transactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between rounded-lg border border-border p-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-full ${
                        tx.type === "credito" ? "bg-primary/10" : "bg-destructive/10"
                      }`}
                    >
                      {tx.type === "credito" ? (
                        <ArrowUpRight className="h-4 w-4 text-primary" />
                      ) : (
                        <ArrowDownRight className="h-4 w-4 text-destructive" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{tx.description}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(tx.createdAt).toLocaleDateString("pt-BR", {
                          day: "2-digit",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                  <Badge variant={tx.type === "credito" ? "default" : "destructive"}>
                    {tx.type === "credito" ? "+" : "-"} R$ {tx.amount.toFixed(2)}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
