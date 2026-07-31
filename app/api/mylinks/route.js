import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  const body = await request.json();

  const client = await clientPromise;
  const db = client.db("bitlinks");
  const collection = db.collection("url");

  const links = await collection.find({
    email: body.email,
  }).toArray();

  return Response.json({
    success: true,
    links,
  });
}