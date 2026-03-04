import { NextResponse } from "next/server"
import { getAdminByEmail } from "@/lib/data-store"

export async function POST(request: Request) {
  const { email, password } = await request.json()

  const admin = getAdminByEmail(email)
  if (!admin || admin.password !== password) {
    return NextResponse.json({ error: "Credenciais invalidas" }, { status: 401 })
  }

  const { password: _, ...safeAdmin } = admin
  return NextResponse.json(safeAdmin)
}
