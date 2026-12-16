// File: create/route.ts located in app/api/users/
 
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/Users";
 
// Shape of the data we expect from the frontend
interface CreateUserBody {
  email: string;
  name: string;
  fname: string;
  password: string;
  status: string;
}
 
const ALLOWED_STATUS = ["active", "inactive"];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 
// Check that a value is a string that is not empty
function isFilled(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}
 
// POST /api/users/create
export async function POST(request: NextRequest) {
  // Step 1: read the JSON body sent by the client
  let body: Partial<Record<keyof CreateUserBody, unknown>>;
 
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON" },
      { status: 400 }
    );
  }
 
  // Step 2: validate the data
  const { email, name, fname, password, status } = body;
 
  if (
    !isFilled(email) ||
    !isFilled(name) ||
    !isFilled(fname) ||
    !isFilled(password) ||
    !isFilled(status)
  ) {
    return NextResponse.json(
      { error: "email, name, fname, password and status are required" },
      { status: 400 }
    );
  }
 
  const cleanEmail = email.trim().toLowerCase();
 
  if (!EMAIL_PATTERN.test(cleanEmail)) {
    return NextResponse.json(
      { error: "Email address is not valid" },
      { status: 400 }
    );
  }
 
  if (password.length < 6) {
    return NextResponse.json(
      { error: "Password must be at least 6 characters" },
      { status: 400 }
    );
  }
 
  if (!ALLOWED_STATUS.includes(status)) {
    return NextResponse.json(
      { error: "Status must be active or inactive" },
      { status: 400 }
    );
  }
 
  try {
    await connectDB();
 
    // Step 3: do not allow two users with the same email
    const existingUser = await User.findOne({ email: cleanEmail });
 
    if (existingUser) {
      return NextResponse.json(
        { error: "A user with this email already exists" },
        { status: 409 }
      );
    }
 
    // Step 4: never save a plain password, save its hash
    const hashedPassword = await bcrypt.hash(password, 10);
 
    // Step 5: insert the new document in the Users collection
    const user = await User.create({
      email: cleanEmail,
      name: name.trim(),
      fname: fname.trim(),
      password: hashedPassword,
      status,
    });
 
    // Step 6: send back the saved user, but without the password
    return NextResponse.json(
      {
        message: "User created successfully",
        user: {
          email: user.email,
          name: user.name,
          fname: user.fname,
          status: user.status
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("CREATE USER ERROR:", error);
 
    return NextResponse.json(
      { error: "Failed to create user" },
      { status: 500 }
    );
  }
}