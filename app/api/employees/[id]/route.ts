import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import jwt from "jsonwebtoken"

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params

  await prisma.user.delete({
    where: { id },
  })

  return NextResponse.json({ message: "Deleted" })
}

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    const body = await req.json()

    const updatedUser = await prisma.user.update({
      where: { id },
      data: {
        name: body.name,
        position: body.position,
        salary: body.salary ? Number(body.salary) : null,
        phone: body.phone,
      },
    })

    return NextResponse.json(updatedUser)
  } catch (error) {
    return NextResponse.json(
      { error: "Update failed" },
      { status: 500 }
    )
  }
}