import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET() {
  const products = await prisma.product.findMany({
    include: { user: true }
  })
  return NextResponse.json(products)
}

export async function POST(req: Request) {
  const body = await req.json()

  const product = await prisma.product.create({
    data: {
      name: body.name,
      price: body.price,
      stock: body.stock,
      userId: body.userId
    }
  })

  return NextResponse.json(product)
}