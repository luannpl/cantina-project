import { NextResponse } from "next/server"
import { getAllChildren, addChildToParent } from "@/lib/data-store"

export async function GET() {
  const children = getAllChildren()
  return NextResponse.json(children)
}

export async function POST(request: Request) {
  const data = await request.json()

  if (!data.parentId || !data.name || !data.grade) {
    return NextResponse.json({ error: "parentId, nome e serie sao obrigatorios" }, { status: 400 })
  }

  const child = addChildToParent(data.parentId, { name: data.name, grade: data.grade })
  if (!child) {
    return NextResponse.json({ error: "Responsavel nao encontrado" }, { status: 404 })
  }
  return NextResponse.json(child, { status: 201 })
}
