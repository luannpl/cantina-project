import { NextResponse } from "next/server"
import { getOrdersByParent, getOrdersByChild, createOrder, debitWallet, getAllTodayOrders, updateOrderStatus } from "@/lib/data-store"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const parentId = searchParams.get("parentId")
  const childId = searchParams.get("childId")
  const today = searchParams.get("today")

  if (today === "true") {
    return NextResponse.json(getAllTodayOrders())
  }
  if (childId) {
    return NextResponse.json(getOrdersByChild(childId))
  }
  if (parentId) {
    return NextResponse.json(getOrdersByParent(parentId))
  }
  return NextResponse.json({ error: "Parametro necessario" }, { status: 400 })
}

export async function POST(request: Request) {
  const body = await request.json()
  const { parentId, childId, childName, items, total, date } = body

  // Debit wallet
  const debited = debitWallet(childId, parentId, total, `Pedido de lanche`)
  if (!debited) {
    return NextResponse.json({ error: "Saldo insuficiente" }, { status: 400 })
  }

  const order = createOrder({
    parentId,
    childId,
    childName,
    items,
    total,
    date,
    status: "pendente",
  })

  return NextResponse.json(order)
}

export async function PATCH(request: Request) {
  const { orderId, status } = await request.json()
  const order = updateOrderStatus(orderId, status)
  if (!order) {
    return NextResponse.json({ error: "Pedido nao encontrado" }, { status: 404 })
  }
  return NextResponse.json(order)
}
