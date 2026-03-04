import { NextResponse } from "next/server"
import { findChildByCode, getOrdersByChild, getWallet } from "@/lib/data-store"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get("code")

  if (!code) {
    return NextResponse.json({ error: "Codigo necessario" }, { status: 400 })
  }

  const result = findChildByCode(code)
  if (!result) {
    return NextResponse.json({ error: "Aluno nao encontrado" }, { status: 404 })
  }

  const today = new Date().toISOString().split("T")[0]
  const orders = getOrdersByChild(result.child.id).filter(
    (o) => o.date === today && (o.status === "pendente" || o.status === "pronto")
  )
  const wallet = getWallet(result.child.id)

  return NextResponse.json({
    child: result.child,
    parentName: result.parent.name,
    orders,
    balance: wallet.balance,
  })
}
