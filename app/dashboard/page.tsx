"use client"

import { Bar } from "react-chartjs-2"
import { CategoryScale, LinearScale, BarElement } from "chart.js"

ChartJS.register(CategoryScale, LinearScale, BarElement)
import { useEffect, useState } from "react"
import { Pie } from "react-chartjs-2"
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js"

ChartJS.register(ArcElement, Tooltip, Legend)

export default function Dashboard() {
  const [employees, setEmployees] = useState<any[]>([])
  const [search, setSearch] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5
  const [editingEmployee, setEditingEmployee] = useState<any>(null)
  const [formData, setFormData] = useState({
  name: "",
  position: "",
  salary: "",
  phone: "",
})
const [darkMode, setDarkMode] = useState(false)
const [currentUser, setCurrentUser] = useState<any>(null)
const [showAddModal, setShowAddModal] = useState(false)

const [newEmployee, setNewEmployee] = useState({
  name: "",
  email: "",
  position: "",
  salary: "",
  phone: "",
  role: "STAFF",
})

const salaryChartData = {
  labels: ["Total Salary"],
  datasets: [
    {
      label: "Salary",
      data: [
        employees.reduce(
          (sum, emp) => sum + Number(emp.salary || 0),
          0
        ),
      ],
      backgroundColor: "#3b82f6",
    },
  ],
}

  useEffect(() => {
  fetch("/api/employees")
    .then(res => res.json())
    .then(data => setEmployees(data))
}, [])

useEffect(() => {
  const savedTheme = localStorage.getItem("theme")

  if (savedTheme === "dark") {
    document.documentElement.classList.add("dark")
    setDarkMode(true)
  }
}, [])

useEffect(() => {
  fetch("/api/auth/me")
    .then(res => res.json())
    .then(data => setCurrentUser(data))
}, [])


  const handleLogout = async () => {
  await fetch("/api/auth/logout", {
    method: "POST",
  })

  window.location.href = "/login"
}

const filteredEmployees = employees.filter(emp =>
  emp.name.toLowerCase().includes(search.toLowerCase()) ||
  emp.email.toLowerCase().includes(search.toLowerCase())
)
const indexOfLast = currentPage * itemsPerPage
const indexOfFirst = indexOfLast - itemsPerPage

const currentEmployees = filteredEmployees.slice(
  indexOfFirst,
  indexOfLast
)

const totalPages = Math.ceil(
  filteredEmployees.length / itemsPerPage
)

const handleDelete = async (id: string) => {
  const confirmDelete = confirm("Are you sure?")
  if (!confirmDelete) return

  await fetch(`/api/employees/${id}`, {
    method: "DELETE",
  })

  setEmployees(prev =>
    prev.filter(emp => emp.id !== id)
  )
}

const handleEdit = (emp: any) => {
  setEditingEmployee(emp)
  setFormData({
    name: emp.name || "",
    position: emp.position || "",
    salary: emp.salary || "",
    phone: emp.phone || "",
  })
}

const handleUpdate = async () => {
  await fetch(`/api/employees/${editingEmployee.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  })

  setEmployees(prev =>
  prev.map(emp =>
    emp.id === editingEmployee.id
      ? { 
          ...emp, 
          ...formData,
          salary: formData.salary ? Number(formData.salary) : null
        }
      : emp
    )
  )

  setEditingEmployee(null)
}

const chartData = {
  labels: ["Admin", "Staff"],
  datasets: [
    {
      data: [
        employees.filter(e => e.role === "ADMIN").length,
        employees.filter(e => e.role === "STAFF").length,
      ],
      backgroundColor: ["#3b82f6", "#22c55e"],
      borderWidth: 1,
    },
  ],
}

const toggleDarkMode = () => {
  if (darkMode) {
    document.documentElement.classList.remove("dark")
    localStorage.setItem("theme", "light")
  } else {
    document.documentElement.classList.add("dark")
    localStorage.setItem("theme", "dark")
  }

  setDarkMode(!darkMode)
}

const handleAddEmployee = async () => {
  const res = await fetch("/api/employees", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...newEmployee,
      salary: Number(newEmployee.salary),
    }),
  })

  const data = await res.json()

  if (res.ok) {
    setEmployees(prev => [...prev, data])
    setShowAddModal(false)

    setNewEmployee({
      name: "",
      email: "",
      position: "",
      salary: "",
      phone: "",
      role: "STAFF",
    })
  } else {
    alert(data.message)
  }
}

 return (
  <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-8 transition-colors">

    {/* Header */}
    <div className="flex justify-between items-center mb-8">
      <div>
        
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Employee Management
        </h1>
        <p className="text-gray-500">
          Manage your company employees
        </p>
      </div>

      <div className="flex items-center gap-6">

  {/* User Info */}
  <div className="text-right">
    <p className="font-semibold text-gray-800 dark:text-white">
      {currentUser?.email}
    </p>
    <span
  className={`px-3 py-1 rounded-full text-xs font-semibold ${
    currentUser?.role === "ADMIN"
      ? "bg-green-100 text-green-700"
      : "bg-blue-100 text-blue-700"
  }`}
>
  {currentUser?.role}
</span>
  </div>

  {/* Add Employee (ADMIN only) */}
  {currentUser?.role === "ADMIN" && (
  <button
    onClick={() => setShowAddModal(true)}
    className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
  >
    + Add Employee
  </button>
)}

  {/* Dark Mode */}
  <button
    onClick={toggleDarkMode}
    className="bg-gray-800 text-white px-4 py-2 rounded-lg shadow hover:bg-gray-900 transition dark:bg-yellow-400 dark:text-black"
  >
    {darkMode ? "☀ Light" : "🌙 Dark"}
  </button>

  {/* Logout */}
  <button
    onClick={handleLogout}
    className="bg-red-500 text-white px-4 py-2 rounded-lg shadow hover:bg-red-600 transition"
  >
    Logout
  </button>

</div>
    </div>

    {/* Stats Cards */} 
<div className="grid grid-cols-3 gap-6 mb-8">
  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
    <h2 className="text-gray-500 text-sm">Admins</h2>
    <p className="text-2xl font-bold text-blue-600">
      {employees.filter(e => e.role === "ADMIN").length}
    </p>
  </div>

  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
    <h2 className="text-gray-500 text-sm">Staff</h2>
    <p className="text-2xl font-bold text-green-600">
      {employees.filter(e => e.role === "STAFF").length}
    </p>
  </div>

  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
    <h2 className="text-gray-500 text-sm">Total Employees</h2>
    <p className="text-2xl font-bold text-gray-800 dark:text-white">
      {employees.length}
    </p>
  </div>
</div>
{/* Charts Section */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

  {/* Pie Chart */}
  <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
    <h2 className="text-md font-semibold mb-3 text-center">
      Role Distribution
    </h2>

    <div className="h-64 flex items-center justify-center">
      <Pie
        data={chartData}
        options={{
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "bottom",
            },
          },
        }}
      />
    </div>
  </div>

  {/* Bar Chart */}
  <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
    <h2 className="text-md font-semibold mb-3 text-center">
      Total Salary
    </h2>

    <div className="h-64">
      <Bar
        data={salaryChartData}
        options={{
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false,
            },
          },
        }}
      />
    </div>
  </div>

</div>

    {/* Table */}
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">

  <div className="p-4 border-b dark:border-gray-700">
    <input
      type="text"
      placeholder="Search employee..."
      value={search}
      onChange={(e) => {
        setSearch(e.target.value)
        setCurrentPage(1)
      }}
      className="w-full p-3 rounded-lg border dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition"
    />
  </div>

  <table className="w-full text-sm">
    <thead className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-200 uppercase text-xs tracking-wider">
      <tr>
        <th className="px-6 py-4 text-left">Name</th>
        <th className="px-6 py-4 text-left">Email</th>
        <th className="px-6 py-4 text-left">Role</th>
        <th className="px-6 py-4 text-left">Position</th>
        <th className="px-6 py-4 text-left">Salary</th>
        <th className="px-6 py-4 text-left">Phone</th>
        <th className="px-6 py-4 text-center">Action</th>
      </tr>
    </thead>

    <tbody className="divide-y dark:divide-gray-700">
      {currentEmployees.map((emp, index) => (
        <tr
          key={emp.id}
          className={`hover:bg-gray-50 dark:hover:bg-gray-700 transition ${
            index % 2 === 0
              ? "bg-white dark:bg-gray-800"
              : "bg-gray-50 dark:bg-gray-900"
          }`}
        >
          <td className="px-6 py-4 font-medium text-gray-800 dark:text-white">
            {emp.name}
          </td>

          <td className="px-6 py-4">{emp.email}</td>

          <td className="px-6 py-4">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                emp.role === "ADMIN"
                  ? "bg-green-100 text-green-700"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              {emp.role}
            </span>
          </td>

          <td className="px-6 py-4">{emp.position || "-"}</td>

          <td className="px-6 py-4 font-semibold text-gray-700 dark:text-gray-300">
            {emp.salary ? `฿ ${emp.salary.toLocaleString()}` : "-"}
          </td>

          <td className="px-6 py-4">{emp.phone || "-"}</td>

          <td className="px-6 py-4 text-center space-x-2">
            {(currentUser?.role === "ADMIN" ||
              currentUser?.id === emp.id) && (
              <button
                onClick={() => handleEdit(emp)}
                className="px-3 py-1 text-xs bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
              >
                Edit
              </button>
            )}

            {currentUser?.role === "ADMIN" && (
              <button
                onClick={() => handleDelete(emp.id)}
                className="px-3 py-1 text-xs bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
)}

</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {showAddModal && (
  <div className="fixed inset-0 bg-black/40 bg-opacity-50 flex items-center justify-center">

    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl w-96 shadow-xl">

      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
        Add Employee
      </h2>

      <div className="flex flex-col gap-3">
        <p>Name</p>
        <input
          placeholder="Name"
          value={newEmployee.name}
          onChange={(e) =>
            setNewEmployee({ ...newEmployee, name: e.target.value })
          }
          className="p-2 border rounded"
        />

        <p>Email</p>
        <input
          placeholder="Email"
          value={newEmployee.email}
          onChange={(e) =>
            setNewEmployee({ ...newEmployee, email: e.target.value })
          }
          className="p-2 border rounded"
        />
        <p>Position</p>
        <input
          placeholder="Position"
          value={newEmployee.position}
          onChange={(e) =>
            setNewEmployee({ ...newEmployee, position: e.target.value })
          }
          className="p-2 border rounded"
        />

        <p>Salary</p>
        <input
          placeholder="Salary"
          type="number"
          value={newEmployee.salary}
          onChange={(e) =>
            setNewEmployee({ ...newEmployee, salary: e.target.value })
          }
          className="p-2 border rounded"
        />

        <p>Phone</p>
        <input
          placeholder="Phone"
          value={newEmployee.phone}
          onChange={(e) =>
            setNewEmployee({ ...newEmployee, phone: e.target.value })
          }
          className="p-2 border rounded"
        />

        <div className="flex justify-end gap-2 mt-4">

          <button
            onClick={() => setShowAddModal(false)}
            className="px-4 py-2 bg-gray-400 text-white rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleAddEmployee}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Save
          </button>

        </div>

      </div>
    </div>
  </div>
)}
      <div className="flex justify-center gap-2 mt-6">
  {Array.from({ length: totalPages }, (_, i) => (
    <button
      key={i}
      onClick={() => setCurrentPage(i + 1)}
      className={`px-3 py-1 rounded ${
        currentPage === i + 1
          ? "bg-blue-600 text-white"
          : "bg-gray-200"
      }`}
    >
      {i + 1}
    </button>
  ))}
</div>
    </div>
    {editingEmployee && (
  <div className="fixed inset-0 bg-black/40 bg-opacity-50 flex items-center justify-center">

    <div className="bg-white dark:bg-gray-800 w-[420px] rounded-2xl shadow-2xl p-6 animate-fadeIn">

      <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">
        Edit Employee
      </h2>

      <div className="space-y-4">
      <p>Name</p>
        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
          className="w-full p-3 rounded-lg border dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition"
        />
        <p>Position</p>
        <input
          type="text"
          placeholder="Position"
          value={formData.position}
          onChange={(e) =>
            setFormData({ ...formData, position: e.target.value })
          }
          className="w-full p-3 rounded-lg border dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition"
        />
        <p>Salary</p>
        <input
          type="number"
          placeholder="Salary"
          value={formData.salary}
          onChange={(e) =>
            setFormData({ ...formData, salary: e.target.value })
          }
          className="w-full p-3 rounded-lg border dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition"
        />
        <p>Phone</p>
        <input
          type="text"
          placeholder="Phone"
          value={formData.phone}
          onChange={(e) =>
            setFormData({ ...formData, phone: e.target.value })
          }
          className="w-full p-3 rounded-lg border dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition"
        />

      </div>

      <div className="flex justify-end gap-3 mt-6">

        <button
          onClick={() => setEditingEmployee(null)}
          className="px-4 py-2 bg-gray-300 dark:bg-gray-600 rounded-lg hover:opacity-80 transition"
        >
          Cancel
        </button>

        <button
          onClick={handleUpdate}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow"
        >
          Save Changes
        </button>
      </div>
    </div>
  </div>
)}
      </div>
)
}