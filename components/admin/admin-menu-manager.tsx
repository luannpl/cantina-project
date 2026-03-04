"use client"

import { useEffect, useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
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
import { Plus, Pencil, Trash2, Leaf } from "lucide-react"
import { toast } from "sonner"
import type { MenuItem } from "@/lib/types"

const CATEGORY_LABELS: Record<string, string> = {
  principal: "Prato Principal",
  acompanhamento: "Acompanhamento",
  bebida: "Bebida",
  sobremesa: "Sobremesa",
}

const ALLERGEN_OPTIONS = ["gluten", "lactose", "ovo", "soja", "amendoim", "frutos do mar"]

const emptyForm = {
  name: "",
  description: "",
  price: "",
  category: "principal" as MenuItem["category"],
  image: "",
  healthy: true,
  allergens: [] as string[],
  available: true,
}

export function AdminMenuManager() {
  const [items, setItems] = useState<MenuItem[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const loadItems = useCallback(async () => {
    const res = await fetch("/api/admin/menu")
    const data = await res.json()
    setItems(data)
  }, [])

  useEffect(() => {
    loadItems()
  }, [loadItems])

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
  }

  const openEdit = (item: MenuItem) => {
    setEditingId(item.id)
    setForm({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
      image: item.image,
      healthy: item.healthy,
      allergens: [...item.allergens],
      available: item.available,
    })
    setDialogOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const body = {
        ...form,
        price: parseFloat(form.price),
      }

      if (editingId) {
        const res = await fetch(`/api/admin/menu/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        })
        if (!res.ok) throw new Error()
        toast.success("Item atualizado com sucesso!")
      } else {
        const res = await fetch("/api/admin/menu", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        })
        if (!res.ok) throw new Error()
        toast.success("Item criado com sucesso!")
      }

      setDialogOpen(false)
      resetForm()
      loadItems()
    } catch {
      toast.error("Erro ao salvar item.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleToggle = async (id: string) => {
    await fetch(`/api/admin/menu/${id}`, { method: "PATCH" })
    loadItems()
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir este item?")) return
    await fetch(`/api/admin/menu/${id}`, { method: "DELETE" })
    toast.success("Item excluido.")
    loadItems()
  }

  const toggleAllergen = (allergen: string) => {
    setForm((prev) => ({
      ...prev,
      allergens: prev.allergens.includes(allergen)
        ? prev.allergens.filter((a) => a !== allergen)
        : [...prev.allergens, allergen],
    }))
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Cardapio</h2>
          <p className="text-muted-foreground">Gerencie os itens disponiveis no cardapio</p>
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
              Novo Item
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{editingId ? "Editar Item" : "Novo Item do Cardapio"}</DialogTitle>
              <DialogDescription>
                {editingId
                  ? "Atualize as informacoes do item."
                  : "Preencha os dados para adicionar um novo item ao cardapio."}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Nome</Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Ex: Frango Grelhado"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="description">Descricao</Label>
                <Textarea
                  id="description"
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder="Descricao do item..."
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="price">Preco (R$)</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    min="0"
                    value={form.price}
                    onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                    placeholder="0.00"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Categoria</Label>
                  <Select
                    value={form.category}
                    onValueChange={(v) => setForm((f) => ({ ...f, category: v as MenuItem["category"] }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="principal">Prato Principal</SelectItem>
                      <SelectItem value="acompanhamento">Acompanhamento</SelectItem>
                      <SelectItem value="bebida">Bebida</SelectItem>
                      <SelectItem value="sobremesa">Sobremesa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="image">URL da Imagem</Label>
                <Input
                  id="image"
                  value={form.image}
                  onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                  placeholder="/images/item.jpg"
                />
              </div>
              <div className="flex flex-col gap-3">
                <Label>Alergenos</Label>
                <div className="flex flex-wrap gap-2">
                  {ALLERGEN_OPTIONS.map((allergen) => (
                    <Badge
                      key={allergen}
                      variant={form.allergens.includes(allergen) ? "default" : "outline"}
                      className="cursor-pointer select-none capitalize"
                      onClick={() => toggleAllergen(allergen)}
                    >
                      {allergen}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Switch
                    id="healthy"
                    checked={form.healthy}
                    onCheckedChange={(v) => setForm((f) => ({ ...f, healthy: v }))}
                  />
                  <Label htmlFor="healthy">Saudavel</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    id="available"
                    checked={form.available}
                    onCheckedChange={(v) => setForm((f) => ({ ...f, available: v }))}
                  />
                  <Label htmlFor="available">Disponivel</Label>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" disabled={isSubmitting} className="w-full">
                  {isSubmitting ? "Salvando..." : editingId ? "Atualizar" : "Criar Item"}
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
                <TableHead className="hidden md:table-cell">Categoria</TableHead>
                <TableHead>Preco</TableHead>
                <TableHead className="hidden sm:table-cell">Status</TableHead>
                <TableHead className="hidden sm:table-cell">Saudavel</TableHead>
                <TableHead className="text-right">Acoes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                    Nenhum item cadastrado.
                  </TableCell>
                </TableRow>
              ) : (
                items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-foreground">{item.name}</span>
                        <span className="text-xs text-muted-foreground md:hidden">
                          {CATEGORY_LABELS[item.category]}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <Badge variant="secondary">{CATEGORY_LABELS[item.category]}</Badge>
                    </TableCell>
                    <TableCell className="font-medium text-foreground">
                      R$ {item.price.toFixed(2)}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <button
                        onClick={() => handleToggle(item.id)}
                        className="cursor-pointer"
                        aria-label={item.available ? "Desativar item" : "Ativar item"}
                      >
                        <Badge variant={item.available ? "default" : "outline"}>
                          {item.available ? "Ativo" : "Inativo"}
                        </Badge>
                      </button>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {item.healthy && <Leaf className="h-4 w-4 text-primary" />}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" onClick={() => openEdit(item)} aria-label="Editar item">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(item.id)}
                          className="text-destructive hover:text-destructive"
                          aria-label="Excluir item"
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
