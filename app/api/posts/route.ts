import { connectDB } from "@/lib/mongodb";
import posts from "@/models/Post";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();
  const post = await posts.create(body);
  return NextResponse.json(post);
}

export async function GET() {
  await connectDB();
  const post = await posts.find();
  return NextResponse.json(post);
}
