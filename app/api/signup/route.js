import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";

export async function POST(request) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return Response.json({
        success: false,
        message: "Please fill all fields",
      });
    }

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
      createdAt: new Date(),
    });

    return Response.json({
      success: true,
      message: "Signup successful",
    });

  } catch (error) {
    console.log(error);

    return Response.json({
      success: false,
      message: "Something went wrong",
    });
  }
}