"use client";

import { useState } from "react";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    const res = await fetch("/api/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });

    const data = await res.json();
    alert(data.message);

    if (data.success) {
      window.location.href = "/login";
    }
  };

  return (
    <div className="max-w-md mx-auto bg-purple-100 p-6 rounded-lg mt-10">
      <h1 className="text-2xl font-bold mb-4">Signup</h1>

      <input
        type="text"
        placeholder="Name"
        className="w-full p-3 mb-3 border rounded"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        className="w-full p-3 mb-3 border rounded"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full p-3 mb-3 border rounded"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={handleSignup}
        className="w-full bg-purple-600 text-white p-3 rounded"
      >
        Signup
      </button>
    </div>
  );
}