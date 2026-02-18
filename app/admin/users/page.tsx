"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AdminSidebar } from "@/components/admin-sidebar"

export default function UsersPage() {
  useEffect(() => {
    const authenticated = localStorage.getItem("isAuthenticated") === "true"
    if (!authenticated) {
      window.location.href = "/login"
    }
  }, [])

  const users = [
    { id: 1, email: "admin@example.com", role: "Administrator", status: "Active", joined: "2024-01-15" },
    { id: 2, email: "recorder@example.com", role: "Record Officer", status: "Active", joined: "2024-02-01" },
    { id: 3, email: "verifier@example.com", role: "Verifier", status: "Active", joined: "2024-02-15" },
  ]

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-foreground">User Management</h1>
            <Button className="bg-primary hover:bg-primary/90">Add User</Button>
          </div>

          <Card>
            <div className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold text-white">Email</th>
                      <th className="text-left py-3 px-4 font-semibold text-white">Role</th>
                      <th className="text-left py-3 px-4 font-semibold text-white">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-white">Joined</th>
                      <th className="text-left py-3 px-4 font-semibold text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                        <td className="py-3 px-4 text-white">{user.email}</td>
                        <td className="py-3 px-4 text-white">{user.role}</td>
                        <td className="py-3 px-4">
                          <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
                            {user.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-white">{user.joined}</td>
                        <td className="py-3 px-4">
                          <Button size="sm" variant="outline">
                            Edit
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
