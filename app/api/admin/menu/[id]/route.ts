import { NextResponse } from "next/server"
import { updateMenuItem, toggleMenuItemAvailability, deleteMenuItem } from "@/lib/data-store"

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const data = await request.json()
  const updated = updateMenuItem(id, data)
  if (!updated) {
    return NextResponse.json({ error: "Item nao encontrado" }, { status: 404 })
  }
  return NextResponse.json(updated)
}

export async function PATCH(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const toggled = toggleMenuItemAvailability(id)
  if (!toggled) {
    return NextResponse.json({ error: "Item nao encontrado" }, { status: 404 })
  }
  return NextResponse.json(toggled)
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const deleted = deleteMenuItem(id)
  if (!deleted) {
    return NextResponse.json({ error: "Item nao encontrado" }, { status: 404 })
  }
  return NextResponse.json({ success: true })
}
