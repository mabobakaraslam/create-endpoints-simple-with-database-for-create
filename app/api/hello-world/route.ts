//File: hello-world/route.ts located in app/api/
 
import { NextResponse } from "next/server";
 
export async function GET() {
  const response = {
    status: "ok",
    responseValue: "hello world"
  }
 
  return NextResponse.json(response);
}