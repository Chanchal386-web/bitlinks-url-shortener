import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "@/lib/mongodb";

export async function POST(req) {
    try {
        const { _id, url, shorturl } = await req.json();

        const client = await clientPromise;
        const db = client.db("bitlinks");
        const collection = db.collection("url");

        await collection.updateOne(
            { _id: new ObjectId(_id) },
            {
                $set: {
                    url,
                    shorturl,
                },
            }
        );

        return NextResponse.json({
            success: true,
            message: "Link Updated Successfully",
        });
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: "Something went wrong",
        });
    }
}