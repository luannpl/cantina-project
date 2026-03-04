import { NextResponse } from "next/server"
import { getAllMenuItems, createMenuItem } from "@/lib/data-store"

export async function GET() {
  const items = getAllMenuItems()
  return NextResponse.json(items)
}

export async function POST(request: Request) {
  const data = await request.json()

  if (!data.name || !data.price || !data.category) {
    return NextResponse.json({ error: "Nome, preco e categoria sao obrigatorios" }, { status: 400 })
  }

  const item = createMenuItem({
    name: data.name,
    description: data.description || "",
    price: Number(data.price),
    category: data.category,
    image: data.image || "/images/frango.jpg",
    healthy: data.healthy ?? true,
    allergens: data.allergens || [],
    available: data.available ?? true,
  })

  return NextResponse.json(item, { status: 201 })
}
