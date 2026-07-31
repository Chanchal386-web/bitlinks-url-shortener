"use client";

import { useState } from "react";

export default function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });


  const sendMessage = async () => {

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });


    const data = await res.json();

    if (data.success) {
      alert("Message sent successfully!");

      setFormData({
        name: "",
        email: "",
        message: "",
      });

    } else {
      alert("Something went wrong");
    }

  };


  return (
    <div className="min-h-screen bg-purple-100 py-16 px-6">

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg">

        <h1 className="text-4xl font-bold text-center mb-6">
          Contact Us
        </h1>

        <p className="text-gray-700 text-center mb-8">
          Have any questions or suggestions? Feel free to contact us.
        </p>


        <div className="flex flex-col gap-4">

          <input
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            className="border p-3 rounded-lg"
          />


          <input
            type="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="border p-3 rounded-lg"
          />


          <textarea
            placeholder="Your Message"
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            className="border p-3 rounded-lg h-32"
          ></textarea>


          <button
            onClick={sendMessage}
            className="bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700"
          >
            Send Message
          </button>

        </div>

      </div>

    </div>
  );
}