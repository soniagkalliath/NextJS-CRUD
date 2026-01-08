import { connectDB } from "@/lib/mongodb";
import posts from "@/models/Post";
import { NextResponse } from "next/server";

export async function GET(_: Request, { params }: { params: { id: string } }) {
     const {id} = await params
  await connectDB();
  const post = await posts.findById(id);
  return NextResponse.json(post);
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
     const {id} = await params
  await connectDB();
  const body = await req.json();
  const updated = await posts.findByIdAndUpdate(id, body, { new: true });
  return NextResponse.json(updated);
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
    const {id} = await params
  await connectDB();
  await posts.findByIdAndDelete(id);
  return NextResponse.json({ message: "Deleted" });
}
