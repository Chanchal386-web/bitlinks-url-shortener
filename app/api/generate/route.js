import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  try {
    const { url, shorturl, email } = await request.json();

    const client = await clientPromise;
    const db = client.db("bitlinks");
    const collection = db.collection("url");

    // Validation
    if (!url || !shorturl) {
      return Response.json({
        success: false,
        message: "Please fill all fields",
      });
    }

    // Check duplicate short URL
    const existing = await collection.findOne({ shorturl });

    if (existing) {
      return Response.json({
        success: false,
        message: "Short URL already exists",
      });
    }

    // Save new URL
    await collection.insertOne({
      url,
      shorturl,
      email,
      clicks: 0,
      createdAt: new Date(),
    });

    return Response.json({
      success: true,
      message: "Short URL generated successfully",
    });

  } 
   catch (error) {
    console.log("GENERATE ERROR:", error);

    return Response.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}
