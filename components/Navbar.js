"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";



const Navbar = () => {

  const [user, setUser] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("user");
    setUser(data ? JSON.parse(data) : null);
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };
  return (
    <nav className='h-16 bg-purple-700 flex justify-between px-3 items-center text-white'>
      <div className="logo font-bold text-2xl">
        <Link href="/"><li>BitLinks</li></Link>

      </div>
      <ul className='flex justify-center gap-4 items-center'>
        <Link href="/"><li>Home</li></Link>
        <Link href="/about"><li>About</li></Link>
        <Link href="/shorten"><li>shorten</li></Link>
        <Link href="/contact"><li>Contact Us</li></Link>
        <div className='flex gap-3 justify-start'>
          <Link href="/shorten"><button className='bg-purple-500 rounded-lg shadow-lg p-3 py-1 font-bold text-white'>Try Now</button></Link>
          <Link href="/github"><button className='bg-purple-500 rounded-lg shadow-lg p-3 py-1 font-bold text-white'>GitHub</button></Link>

          {!user && (
            <Link href="/login">
              <button className="bg-green-500 rounded-lg shadow-lg p-3 py-1 font-bold text-white">
                Login
              </button>
            </Link>
          )}

          {user && (
            <Link href="/mylinks">
              <button className="bg-blue-500 rounded-lg shadow-lg p-3 py-1 font-bold text-white">
                My Links
              </button>
            </Link>
          )}



          {user && (
            <button
              onClick={logout}
              className="bg-red-500 rounded-lg shadow-lg p-3 py-1 font-bold text-white"
            >
              Logout
            </button>
          )}
        </div>

      </ul>
    </nav>
  )
}

export default Navbar