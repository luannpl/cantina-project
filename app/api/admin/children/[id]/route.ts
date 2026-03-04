import { NextResponse } from "next/server"
import { updateChild, removeChild } from "@/lib/data-store"

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const data = await request.json()
  const updated = updateChild(id, data)
  if (!updated) {
    return NextResponse.json({ error: "Aluno nao encontrado" }, { status: 404 })
  }
  return NextResponse.json(updated)
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const deleted = removeChild(id)
  if (!deleted) {
    return NextResponse.json({ error: "Aluno nao encontrado" }, { status: 404 })
  }
  return NextResponse.json({ success: true })
}
