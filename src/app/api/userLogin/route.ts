import { createToken } from "@/lib/jwt";
import { PrismaClient } from "@/generated/prisma";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (!user) {
      return NextResponse.json({ error: "user don't exist" }, { status: 409 });
    }
    const match = await bcrypt.compare(password, user?.password);
    if (!match) {
      return NextResponse.json(
        { error: "password is incorrect" },
        { status: 409 }
      );
    }
    const token = await createToken({
      userId: user?.id,
      email: user?.email,
    });
    const response = NextResponse.json(
      {
        success: true,
        message: "User login successfully",
        user: {
          id: user?.id,
          name: user?.name,
          email: user?.email,
        },
      },
      { status: 201 }
    );
    // Set HTTP-only cookie
    response.cookies.set("authToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });
    return response;
  } catch (error) {
    return NextResponse.json({ error: "internal error" }, { status: 500 });
  }
}
