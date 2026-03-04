import { NextResponse } from "next/server"
import { getMenuItems } from "@/lib/data-store"

export async function GET() {
  return NextResponse.json(getMenuItems())
}
