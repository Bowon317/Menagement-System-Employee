"use client"

import { useEffect, useState } from "react"

interface Employee {
  id: string
  name: string
  email: string
  position: string
  salary: number
  phone: string
}

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [search, setSearch] = useState("")
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)

  const [formData, setFormData] = useState<Employee>({
    id: "",
    name: "",
    email: "",
    position: "",
    salary: 0,
    phone: "",
  })

  useEffect(() => {
    fetch("/api/employees")
      .then(res => res.json())
      .then(data => setEmployees(data))
  }, [])

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase()) ||
    emp.email.toLowerCase().includes(search.toLowerCase())
  )

  const handleEdit = (emp: Employee) => {
    setEditingEmployee(emp)
    setFormData(emp)
  }

  const handleUpdate = async () => {
    if (!editingEmployee) return

    await fetch(`/api/employees/${editingEmployee.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })

    setEmployees(
      employees.map(emp =>
        emp.id === editingEmployee.id ? formData : emp
      )
    )

    setEditingEmployee(null)
  }

  const handleDelete = async (id: string) => {
    const confirmDelete = confirm("Are you sure you want to delete?")
    if (!confirmDelete) return

    await fetch(`/api/employees/${id}`, {
      method: "DELETE",
    })

    setEmployees(employees.filter(emp => emp.id !== id))
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Employees Page</h1>

      <input
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none mb-6"
      />

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Position</th>
              <th className="p-4">Salary</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map(emp => (
              <tr key={emp.id} className="border-t hover:bg-gray-50">
                <td className="p-4">{emp.name}</td>
                <td className="p-4">{emp.email}</td>
                <td className="p-4">{emp.position}</td>
                <td className="p-4">{emp.salary?.toLocaleString()} ฿</td>
                <td className="p-4">{emp.phone}</td>
                <td className="p-4 flex gap-2">
                  <button
                    onClick={() => handleEdit(emp)}
                    className="px-3 py-1 bg-yellow-400 text-white rounded-md hover:bg-yellow-500 transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(emp.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {editingEmployee && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white w-[420px] rounded-2xl shadow-2xl p-6">

            <h2 className="text-xl font-bold mb-6">
              Edit Employee
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <input
                type="text"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <input
                type="text"
                value={formData.position}
                onChange={(e) =>
                  setFormData({ ...formData, position: e.target.value })
                }
                className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <input
                type="number"
                value={formData.salary}
                onChange={(e) =>
                  setFormData({ ...formData, salary: Number(e.target.value) })
                }
                className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <input
                type="text"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setEditingEmployee(null)}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:opacity-80"
              >
                Cancel
              </button>

              <button
                onClick={handleUpdate}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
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