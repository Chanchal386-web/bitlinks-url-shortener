import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";

export async function POST(request) {
  try {
    const { name, email, password } = await request.json();

    const client = await clientPromise;
    const db = client.db("bitlinks");
    const users = db.collection("users");

    // Check if user already exists
    const existingUser = await users.findOne({ email });

    if (existingUser) {
      return Response.json({
        success: false,
        message: "User already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    await users.insertOne({
      name,
      email,
      password: hashedPassword,
    });

    return Response.json({
      success: true,
      message: "Registration successful",
    });

  } catch (error) {
    return Response.json({
      success: false,
      message: "Something went wrong",
    });
  }
}