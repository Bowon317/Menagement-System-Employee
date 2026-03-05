import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import jwt from "jsonwebtoken"

export async function GET() {
  try {
    const cookieStore = await cookies() // 👈 ต้อง await
    const token = cookieStore.get("token")?.value

    if (!token) {
      return NextResponse.json(
        { message: "Not authenticated" },
        { status: 401 }
      )
    }

    const user = jwt.verify(token, process.env.JWT_SECRET!)

    return NextResponse.json(user)

  } catch (error) {
    return NextResponse.json(
      { message: "Invalid token" },
      { status: 401 }
    )
  }
}