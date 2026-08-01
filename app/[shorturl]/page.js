import { redirect, notFound } from "next/navigation";
import clientPromise from "@/lib/mongodb";

export default async function Page({ params }) {
  const { shorturl } = await params;

  const client = await clientPromise;
  const db = client.db("bitlinks");
  const collection = db.collection("url");

  const doc = await collection.findOne({ shorturl });

  console.log("Short URL:", shorturl);
  console.log("Document:", doc);

  if (!doc) {
    notFound();
  }

  await collection.updateOne(
    { shorturl },
    {
      $inc: {
        clicks: 1,
      },
    }
  );

  redirect(doc.url);
}