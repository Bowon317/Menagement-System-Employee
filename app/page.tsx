"use client"

import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">

      <div className="bg-white p-10 rounded-3xl shadow-2xl text-center max-w-xl">

        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Employee Management System
        </h1>

        <p className="text-gray-600 mb-8">
          Manage employees, salaries, and company data in one powerful admin dashboard.
        </p>

        <div className="flex justify-center gap-4">

          <Link
            href="/login"
            className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="px-6 py-3 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 transition"
          >
            Register
          </Link>

        </div>

      </div>
    </div>
  )
}