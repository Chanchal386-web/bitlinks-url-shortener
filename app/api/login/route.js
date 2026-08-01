import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    const client = await clientPromise;
    const db = client.db("bitlinks");
    const users = db.collection("users");

    // User check
    const user = await users.findOne({ email });

    if (!user) {
      return Response.json({
        success: false,
        message: "User not found",
      });
    }

    // Password check
    // Password check
    console.log("Entered Password:", password);
    console.log("Stored Password:", user.password);

    const isMatch = await bcrypt.compare(password, user.password);

    console.log("Password Match:", isMatch);

    if (!isMatch) {
      return Response.json({
        success: false,
        message: "Invalid password",
      });
    }

    return Response.json({
      success: true,
      message: "Login successful",
      user: {
        name: user.name,
        email: user.email,
      },
    });

  }
  catch (error) {
    console.log(error);
    return Response.json({
      success: false,
      message: error.message,
    });
  }
}