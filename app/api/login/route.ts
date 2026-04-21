import { NextRequest, NextResponse } from "next/server";
import {User} from "@/module";
import { connectDB } from "@/lib/mongodb";
import { request } from "http";

export async function POST(request: NextRequest) {
  await connectDB();

  const { email, password } = await request.json();

  // find email
  const user = await User.findOne({ email });

  if (!user) {
    return NextResponse.json(
      { error: "Email not registered" },
      { status: 400 }
    );
  }

  // password check
  if (user.password !== password) {
    return NextResponse.json(
      { error: "Wrong password" },
      { status: 401 }
    );
  }

  return NextResponse.json(
    { success: true, data: user },
    { status: 200 }
  );
}
