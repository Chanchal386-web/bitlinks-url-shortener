"use client"


import React, { useEffect, useState } from "react";
import Link from 'next/link'
import toast from "react-hot-toast";

const page = () => {
  const [url, seturl] = useState("")
  const [shorturl, setshorturl] = useState("")
  const [generated, setGenerated] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const user = localStorage.getItem("user");


    if (!user) {
      window.location.href = "/login";
    }
  }, []);

  // const [generated, setgenerated] = useState("")

  const generate = async () => {
    setLoading(true);
    const userData = localStorage.getItem("user");

    if (!userData) {
      window.location.href = "/login";
      return;
    }

    const user = JSON.parse(userData);

    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      url: url,
      shorturl: shorturl,
      email: user.email,
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    fetch("/api/generate", requestOptions)
      .then((response) => response.json())
      .then((result) => {
        setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
        seturl("")
        setshorturl("")

        console.log(result)
        if (result.success) {
          toast.success(result.message);
        } else {
          toast.error(result.message);
        }

        setLoading(false);
      })

      .catch((error) => {
        console.error(error);
        toast.error("Something went wrong");
        setLoading(false);
      });
  }

  return (
    <div className='mx-auto max-w-2xl bg-purple-100 my-16 p-6 rounded-lg flex flex-col gap-4'>
      <h1 className='font-bold text-lg'>Generate your short URLs</h1>
      <div className='flex flex-col gap-2'>
        <input type="text"
          value={url}
          className="w-full p-4 border border-gray-300 bg-white rounded-md focus:outline-purple-600"
          placeholder='Enter your URL'
          onChange={e => { seturl(e.target.value) }} />

        <input type="text"
          value={shorturl}
          className="w-full p-4 border border-gray-300 bg-white rounded-md focus:outline-purple-600"
          placeholder='Enter your preferred short URL text'
          onChange={e => { setshorturl(e.target.value) }} />

        <button
          onClick={generate}
          disabled={loading}
          className="bg-purple-500 text-white rounded-lg p-3 my-3 font-bold hover:bg-purple-600 disabled:bg-gray-400"
        >
          {loading ? "Generating..." : "Generate"}
        </button>

      </div>

      {generated && <> <span className='font-bold text-lg'> Your Link </span><code><Link target="_blank" href={generated}>{generated}</Link>
      </code></>}
    </div>
  )
}

export default page