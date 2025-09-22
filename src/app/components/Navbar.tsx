import React from 'react'
import Link from "next/link";
const Navbar = () => {
  return (
    <div
      className="bg-pink-200 w-full flex justify-end items-center p-6 gap-4"
    >
        <Link href="/" className="bg-green-600 text-white px-5 py-2 rounded-lg shadow hover:bg-green-700">
          Home
        </Link>
        <Link href="/about" className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700">
          About
        </Link>
        <Link href="/contact" className="bg-purple-600 text-white px-5 py-2 rounded-lg shadow hover:bg-purple-700">
          Contact
        </Link>
      </div>
  )
}

export default Navbar