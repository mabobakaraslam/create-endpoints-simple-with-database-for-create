
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/Users";

// GET /api/users
export async function GET() {
  try {
    await connectDB();

    const users = await User.find({})

    return NextResponse.json(users);

  } catch (error) {
    console.error("GET USERS ERROR:", error);

    return NextResponse.json(
      { error: "Failed to load users" },
      { status: 500 }
    );
  }
}
