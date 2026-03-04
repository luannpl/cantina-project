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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Plus, Pencil, Trash2, Search } from "lucide-react"
import { toast } from "sonner"

interface ChildData {
  id: string
  name: string
  grade: string
  code: string
  parentId: string
  parentName: string
}

interface ParentOption {
  id: string
  name: string
  email: string
}

const GRADE_OPTIONS = [
  "1o Ano - Fundamental",
  "2o Ano - Fundamental",
  "3o Ano - Fundamental",
  "4o Ano - Fundamental",
  "5o Ano - Fundamental",
  "6o Ano - Fundamental",
  "7o Ano - Fundamental",
  "8o Ano - Fundamental",
  "9o Ano - Fundamental",
]

const emptyForm = {
  name: "",
  grade: "",
  parentId: "",
}

export function AdminChildrenManager() {
  const [children, setChildren] = useState<ChildData[]>([])
  const [parents, setParents] = useState<ParentOption[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [search, setSearch] = useState("")

  const loadData = useCallback(async () => {
    const [childRes, parentRes] = await Promise.all([
      fetch("/api/admin/children"),
      fetch("/api/admin/parents"),
    ])
    const [childData, parentData] = await Promise.all([childRes.json(), parentRes.json()])
    setChildren(childData)
    setParents(parentData)
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
  }

  const openEdit = (child: ChildData) => {
    setEditingId(child.id)
    setForm({
      name: child.name,
      grade: child.grade,
      parentId: child.parentId,
    })
    setDialogOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      if (editingId) {
        const res = await fetch(`/api/admin/children/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: form.name, grade: form.grade }),
        })
        if (!res.ok) throw new Error()
        toast.success("Aluno atualizado com sucesso!")
      } else {
        if (!form.parentId) {
          toast.error("Selecione um responsavel.")
          setIsSubmitting(false)
          return
        }
        const res = await fetch("/api/admin/children", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        })
        if (!res.ok) throw new Error()
        toast.success("Aluno cadastrado com sucesso!")
      }

      setDialogOpen(false)
      resetForm()
      loadData()
    } catch {
      toast.error("Erro ao salvar aluno.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir este aluno?")) return
    await fetch(`/api/admin/children/${id}`, { method: "DELETE" })
    toast.success("Aluno excluido.")
    loadData()
  }

  const filtered = children.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.code.toLowerCase().includes(search.toLowerCase()) ||
      c.parentName.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Alunos</h2>
          <p className="text-muted-foreground">Gerencie os alunos e seus vinculos</p>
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
              Novo Aluno
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{editingId ? "Editar Aluno" : "Novo Aluno"}</DialogTitle>
              <DialogDescription>
                {editingId
                  ? "Atualize as informacoes do aluno."
                  : "Preencha os dados para cadastrar um novo aluno."}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="child-name">Nome completo</Label>
                <Input
                  id="child-name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Nome do aluno"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Serie</Label>
                <Select value={form.grade} onValueChange={(v) => setForm((f) => ({ ...f, grade: v }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a serie" />
                  </SelectTrigger>
                  <SelectContent>
                    {GRADE_OPTIONS.map((grade) => (
                      <SelectItem key={grade} value={grade}>
                        {grade}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {!editingId && (
                <div className="flex flex-col gap-2">
                  <Label>Responsavel</Label>
                  <Select value={form.parentId} onValueChange={(v) => setForm((f) => ({ ...f, parentId: v }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o responsavel" />
                    </SelectTrigger>
                    <SelectContent>
                      {parents.map((parent) => (
                        <SelectItem key={parent.id} value={parent.id}>
                          {parent.name} ({parent.email})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
              <DialogFooter>
                <Button type="submit" disabled={isSubmitting} className="w-full">
                  {isSubmitting ? "Salvando..." : editingId ? "Atualizar" : "Cadastrar"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar por nome, codigo ou responsavel..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead className="hidden sm:table-cell">Serie</TableHead>
                <TableHead>Codigo</TableHead>
                <TableHead className="hidden md:table-cell">Responsavel</TableHead>
                <TableHead className="text-right">Acoes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="py-8 text-center text-muted-foreground">
                    {search ? "Nenhum aluno encontrado para a busca." : "Nenhum aluno cadastrado."}
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((child) => (
                  <TableRow key={child.id}>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-foreground">{child.name}</span>
                        <span className="text-xs text-muted-foreground sm:hidden">{child.grade}</span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground sm:table-cell">{child.grade}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-mono text-xs">
                        {child.code}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground md:table-cell">{child.parentName}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" onClick={() => openEdit(child)} aria-label="Editar aluno">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(child.id)}
                          className="text-destructive hover:text-destructive"
                          aria-label="Excluir aluno"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
