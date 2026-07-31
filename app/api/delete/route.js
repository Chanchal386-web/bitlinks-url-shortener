import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "../../../lib/mongodb";

export async function POST(req) {
  const client = await clientPromise;
  const db = client.db("bitlinks");

  const { id } = await req.json();

  await db.collection("url").deleteOne({
    _id: new ObjectId(id),
  });

  return NextResponse.json({
    success: true,
    message: "Link deleted",
  });
}