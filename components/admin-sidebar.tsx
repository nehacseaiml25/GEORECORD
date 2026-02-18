"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export function AdminSidebar() {
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("userEmail")
    localStorage.removeItem("userRole")
    localStorage.removeItem("ownerId")
    router.push("/")
  }

  return (
    <aside className="w-72 bg-white border-r border-border/50 flex flex-col shadow-sm">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">GR</span>
          </div>
          <div>
            <h2 className="font-bold text-black text-lg">GeoRecord</h2>
            <p className="text-xs text-gray-600 font-medium">Admin Console</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <Link href="/admin">
          <div className="px-4 py-3 rounded-lg hover:bg-primary/10 text-black cursor-pointer transition-all duration-200 hover:text-primary font-medium">
            <span className="flex items-center gap-2">
              <span>📊</span>
              <span>Dashboard</span>
            </span>
          </div>
        </Link>
        <Link href="/admin/add-record">
          <div className="px-4 py-3 rounded-lg hover:bg-primary/10 text-black cursor-pointer transition-all duration-200 hover:text-primary font-medium">
            <span className="flex items-center gap-2">
              <span>➕</span>
              <span>Add Record</span>
            </span>
          </div>
        </Link>
        <Link href="/admin/records">
          <div className="px-4 py-3 rounded-lg hover:bg-accent/10 text-black cursor-pointer transition-all duration-200 hover:text-accent font-medium">
            <span className="flex items-center gap-2">
              <span>📋</span>
              <span>All Records</span>
            </span>
          </div>
        </Link>
        <Link href="/admin/users">
          <div className="px-4 py-3 rounded-lg hover:bg-secondary/10 text-black cursor-pointer transition-all duration-200 hover:text-secondary font-medium">
            <span className="flex items-center gap-2">
              <span>👥</span>
              <span>Users</span>
            </span>
          </div>
        </Link>
        <Link href="/admin/reports">
          <div className="px-4 py-3 rounded-lg hover:bg-blue-500/10 text-black cursor-pointer transition-all duration-200 hover:text-blue-500 font-medium">
            <span className="flex items-center gap-2">
              <span>📈</span>
              <span>Reports</span>
            </span>
          </div>
        </Link>
        <Link href="/admin/ai-insights">
          <div className="px-4 py-3 rounded-lg hover:bg-purple-500/10 text-black cursor-pointer transition-all duration-200 hover:text-purple-500 font-medium">
            <span className="flex items-center gap-2">
              <span>🤖</span>
              <span>AI Insights</span>
            </span>
          </div>
        </Link>
      </nav>

      <div className="p-4 border-t border-border/50">
        <Button
          onClick={handleLogout}
          className="w-full bg-gradient-to-r from-destructive to-destructive/80 hover:opacity-90 text-white font-semibold transition-all duration-200"
        >
          Logout
        </Button>
      </div>
    </aside>
  )
}
