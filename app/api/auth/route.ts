import { NextResponse } from "next/server"
import { getParentByEmail, getParentById } from "@/lib/data-store"

export async function POST(request: Request) {
  const { email, password } = await request.json()

  const parent = getParentByEmail(email)
  if (!parent || parent.password !== password) {
    return NextResponse.json({ error: "Credenciais invalidas" }, { status: 401 })
  }

  const { password: _, ...safeParent } = parent
  return NextResponse.json({ ...safeParent, role: "parent" })
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const parentId = searchParams.get("parentId")
  if (!parentId) {
    return NextResponse.json({ error: "parentId necessario" }, { status: 400 })
  }
  const parent = getParentById(parentId)
  if (!parent) {
    return NextResponse.json({ error: "Nao encontrado" }, { status: 404 })
  }
  const { password: _, ...safeParent } = parent
  return NextResponse.json(safeParent)
}
