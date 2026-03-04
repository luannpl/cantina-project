"use client"

import { useEffect, useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Plus, Pencil, Trash2, Users } from "lucide-react"
import { toast } from "sonner"

interface ParentData {
  id: string
  name: string
  email: string
  children: { id: string; name: string; grade: string; code: string }[]
}

const emptyForm = {
  name: "",
  email: "",
  password: "",
}

export function AdminParentsManager() {
  const [parents, setParents] = useState<ParentData[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const loadParents = useCallback(async () => {
    const res = await fetch("/api/admin/parents")
    const data = await res.json()
    setParents(data)
  }, [])

  useEffect(() => {
    loadParents()
  }, [loadParents])

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
  }

  const openEdit = (parent: ParentData) => {
    setEditingId(parent.id)
    setForm({
      name: parent.name,
      email: parent.email,
      password: "",
    })
    setDialogOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      if (editingId) {
        const body: Record<string, string> = { name: form.name, email: form.email }
        if (form.password) body.password = form.password
        const res = await fetch(`/api/admin/parents/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        })
        if (!res.ok) throw new Error()
        toast.success("Responsavel atualizado com sucesso!")
      } else {
        if (!form.password) {
          toast.error("Senha obrigatoria para novo responsavel.")
          setIsSubmitting(false)
          return
        }
        const res = await fetch("/api/admin/parents", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        })
        if (!res.ok) throw new Error()
        toast.success("Responsavel criado com sucesso!")
      }

      setDialogOpen(false)
      resetForm()
      loadParents()
    } catch {
      toast.error("Erro ao salvar responsavel.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir este responsavel e todos os seus filhos?")) return
    await fetch(`/api/admin/parents/${id}`, { method: "DELETE" })
    toast.success("Responsavel excluido.")
    loadParents()
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Responsaveis</h2>
          <p className="text-muted-foreground">Gerencie os pais e responsaveis cadastrados</p>
        </div>
        <Dialog
          open={dialogOpen}
          onOpenChange={(open) => {
            setDialogOpen(open)
            if (!open) resetForm()
          }}
        >
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Novo Responsavel
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{editingId ? "Editar Responsavel" : "Novo Responsavel"}</DialogTitle>
              <DialogDescription>
                {editingId
                  ? "Atualize as informacoes do responsavel."
                  : "Preencha os dados para cadastrar um novo responsavel."}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="parent-name">Nome completo</Label>
                <Input
                  id="parent-name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Nome do responsavel"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="parent-email">E-mail</Label>
                <Input
                  id="parent-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="email@exemplo.com"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="parent-password">
                  Senha {editingId && <span className="text-muted-foreground">(deixe vazio para manter)</span>}
                </Label>
                <Input
                  id="parent-password"
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                  placeholder={editingId ? "Nova senha (opcional)" : "Senha de acesso"}
                  required={!editingId}
                />
              </div>
              <DialogFooter>
                <Button type="submit" disabled={isSubmitting} className="w-full">
                  {isSubmitting ? "Salvando..." : editingId ? "Atualizar" : "Cadastrar"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead className="hidden sm:table-cell">E-mail</TableHead>
                <TableHead>Filhos</TableHead>
                <TableHead className="text-right">Acoes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {parents.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="py-8 text-center text-muted-foreground">
                    Nenhum responsavel cadastrado.
                  </TableCell>
                </TableRow>
              ) : (
                parents.map((parent) => (
                  <>
                    <TableRow key={parent.id}>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium text-foreground">{parent.name}</span>
                          <span className="text-xs text-muted-foreground sm:hidden">{parent.email}</span>
                        </div>
                      </TableCell>
                      <TableCell className="hidden text-muted-foreground sm:table-cell">{parent.email}</TableCell>
                      <TableCell>
                        <button
                          onClick={() => setExpandedId(expandedId === parent.id ? null : parent.id)}
                          className="cursor-pointer"
                        >
                          <Badge variant="secondary" className="gap-1">
                            <Users className="h-3 w-3" />
                            {parent.children.length}
                          </Badge>
                        </button>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button variant="ghost" size="icon" onClick={() => openEdit(parent)} aria-label="Editar responsavel">
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(parent.id)}
                            className="text-destructive hover:text-destructive"
                            aria-label="Excluir responsavel"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    {expandedId === parent.id && parent.children.length > 0 && (
                      <TableRow key={`${parent.id}-children`}>
                        <TableCell colSpan={4} className="bg-muted/50 px-6 py-3">
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Filhos vinculados
                          </p>
                          <div className="flex flex-col gap-2">
                            {parent.children.map((child) => (
                              <div
                                key={child.id}
                                className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-2"
                              >
                                <div>
                                  <p className="font-medium text-foreground">{child.name}</p>
                                  <p className="text-xs text-muted-foreground">{child.grade}</p>
                                </div>
                                <Badge variant="outline" className="font-mono text-xs">
                                  {child.code}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
