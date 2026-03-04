import { NextResponse } from "next/server"
import { getAllParents, createParent } from "@/lib/data-store"

export async function GET() {
  const parents = getAllParents()
  return NextResponse.json(parents)
}

export async function POST(request: Request) {
  const data = await request.json()

  if (!data.name || !data.email || !data.password) {
    return NextResponse.json({ error: "Nome, email e senha sao obrigatorios" }, { status: 400 })
  }

  const parent = createParent(data)
  return NextResponse.json(parent, { status: 201 })
}
