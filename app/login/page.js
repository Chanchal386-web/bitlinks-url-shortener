"use client";

import { useState } from "react";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        const res = await fetch("/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email,
                password,
            }),
        });

        const data = await res.json();
        alert(data.message);

        // if (data.success) {
        //   localStorage.setItem("user", JSON.stringify(data.user));
        //   window.location.href = "/shorten";
        // }
        if (data.success) {
            console.log(data.user);
            localStorage.setItem("user", JSON.stringify(data.user));
            window.location.href = "/mylinks";
        }
    };

    return (
        <div className="max-w-md mx-auto bg-purple-100 p-6 rounded-lg mt-10">
            <h1 className="text-2xl font-bold mb-4">Login</h1>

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
                onClick={handleLogin}
                className="w-full bg-purple-600 text-white p-3 rounded"
            >
                Login
            </button>
        </div>
    );
}