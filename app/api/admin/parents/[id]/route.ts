import { NextResponse } from "next/server"
import { updateParent, deleteParent } from "@/lib/data-store"

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const data = await request.json()
  const updated = updateParent(id, data)
  if (!updated) {
    return NextResponse.json({ error: "Responsavel nao encontrado" }, { status: 404 })
  }
  return NextResponse.json(updated)
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const deleted = deleteParent(id)
  if (!deleted) {
    return NextResponse.json({ error: "Responsavel nao encontrado" }, { status: 404 })
  }
  return NextResponse.json({ success: true })
}
