import { NextResponse } from "next/server"
import { getWallet, addCredits } from "@/lib/data-store"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const childId = searchParams.get("childId")
  if (!childId) {
    return NextResponse.json({ error: "childId necessario" }, { status: 400 })
  }
  return NextResponse.json(getWallet(childId))
}

export async function POST(request: Request) {
  const { childId, parentId, amount } = await request.json()
  if (!childId || !parentId || !amount || amount <= 0) {
    return NextResponse.json({ error: "Dados invalidos" }, { status: 400 })
  }
  const wallet = addCredits(childId, parentId, amount)
  return NextResponse.json(wallet)
}
