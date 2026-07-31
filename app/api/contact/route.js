import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  try {
    const { name, email, message } = await request.json();

    const client = await clientPromise;

    console.log("MongoDB Connected");

    const db = client.db("bitlinks");

    const collection = db.collection("contacts");

    const result = await collection.insertOne({
      name,
      email,
      message,
      createdAt: new Date(),
    });

    console.log("Saved ID:", result.insertedId);

    return Response.json({
      success: true,
      message: "Message sent successfully",
    });

  } catch (error) {
    console.log("ERROR:", error);

    return Response.json({
      success: false,
      message: error.message,
    });
  }
}