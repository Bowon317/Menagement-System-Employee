"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">

      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-8 text-gray-800 dark:text-white">
          Management
        </h2>

        <nav className="flex flex-col gap-4">

          <Link
            href="/dashboard"
            className={`p-2 rounded-lg ${
              pathname === "/dashboard"
                ? "bg-blue-600 text-white"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            📊 Dashboard
          </Link>

          <Link
            href="/dashboard/employees"
            className={`p-2 rounded-lg ${
              pathname === "/dashboard/employees"
                ? "bg-blue-600 text-white"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            👥 Employees
          </Link>

          <Link
            href="/dashboard/admin"
            className={`p-2 rounded-lg ${
              pathname === "/dashboard/admin"
                ? "bg-blue-600 text-white"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            🔐 Admin
          </Link>

        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {children}
      </main>

    </div>
  )
}