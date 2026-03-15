import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET() {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      position: true,
      salary: true,
      phone: true,
      createdAt: true,
    },
  })

  return NextResponse.json(users)
}

export async function POST(request: Request) {
  const body = await request.json()

  const employee = await prisma.user.create({
    data: {
      name: body.name,
      email: body.email,
      position: body.position,
      salary: body.salary,
      phone: body.phone,
      role: body.role,
      password: "123456", // ชั่วคราว
    },
  })

  return NextResponse.json(employee)
}