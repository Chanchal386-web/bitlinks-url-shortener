import { redirect, notFound } from "next/navigation";
import clientPromise from "@/lib/mongodb";

export default async function Page({ params }) {

    const shorturl = (await params).shorturl;

    const client = await clientPromise;
    const db = client.db("bitlinks");
    const collection = db.collection("url");

    const doc = await collection.findOne({ shorturl: shorturl });

   if (doc) {

    await collection.updateOne(
        { shorturl: shorturl },
        {
            $inc: {
                clicks: 1
            }
        }
    );

    redirect(doc.url);

} else {
    notFound();
}
}