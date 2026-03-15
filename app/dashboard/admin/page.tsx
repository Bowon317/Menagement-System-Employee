"use client"

import { useEffect, useState } from "react"

export default function AdminPage() {
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/auth/me")
      .then(res => res.json())
      .then(data => {
        setCurrentUser(data)
        setLoading(false)
      })
  }, [])

  if (loading) return <p>Loading...</p>

  if (currentUser?.role !== "ADMIN") {
    return (
      <div className="text-center mt-20">
        <h1 className="text-3xl font-bold text-red-600">
          403 - Access Denied
        </h1>
        <p className="mt-4 text-gray-500">
          You do not have permission to access this page.
        </p>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        🔐 Admin Panel
      </h1>

      <div className="grid grid-cols-3 gap-6">

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-2">
            System Status
          </h2>
          <p className="text-green-600 font-bold">
            Online
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-2">
            Role Management
          </h2>
          <p className="text-gray-500">
            Manage employee permissions
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-2">
            Security
          </h2>
          <p className="text-gray-500">
            JWT authentication enabled
          </p>
        </div>

      </div>
    </div>
  )
}