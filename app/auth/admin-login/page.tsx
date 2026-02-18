"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function AdminLoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "", adminCode: "" })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")

    if (!formData.email || !formData.password || !formData.adminCode) {
      setError("Please fill in all fields")
      return
    }

    if (!formData.email.endsWith("@gov.in") && !formData.email.endsWith("@government.gov")) {
      setError("Only government officials with authorized email domains can access")
      return
    }

    const validAdminCodes = ["ADMIN123", "GOV2024", "SECURE789"]
    if (!validAdminCodes.includes(formData.adminCode)) {
      setError("Invalid admin authentication code - Unauthorized access denied")
      return
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters for government security")
      return
    }

    setLoading(true)
    // Simulate auth delay
    setTimeout(() => {
      localStorage.setItem("isAuthenticated", "true")
      localStorage.setItem("userRole", "admin")
      localStorage.setItem("userEmail", formData.email)
      localStorage.setItem("employeeId", `EMP-${Math.random().toString(36).substr(2, 9).toUpperCase()}`)
      localStorage.setItem("employeeRole", "Government Official")
      localStorage.setItem("loginTime", new Date().toISOString())
      window.location.href = "/admin"
    }, 500)
  }

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 opacity-40"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl -z-10 opacity-40 animate-float"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-10 transition-all group"
        >
          <svg
            className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </Link>

        <Card className="p-10 shadow-2xl border border-border/50 bg-card/80 backdrop-blur-md">
          {/* Header */}
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="w-14 h-14 bg-gradient-to-br from-primary via-blue-500 to-accent rounded-xl flex items-center justify-center shadow-xl">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Admin Portal
              </h1>
              <p className="text-xs text-muted-foreground">Government Official</p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-foreground mb-2">Administration</h2>
          <p className="text-muted-foreground mb-8">Secure access for authorized government officials only</p>

          {error && (
            <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4 mb-6 text-destructive text-sm font-medium flex items-start gap-2">
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5 mb-8">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2.5">Official Email</label>
              <Input
                type="email"
                name="email"
                placeholder="official@government.gov"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-input/50 border-border/50 focus:border-primary transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2.5">Password</label>
              <Input
                type="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-input/50 border-border/50 focus:border-primary transition-all"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2.5">
                <label className="block text-sm font-semibold text-foreground">Authentication Code</label>
                <span className="text-xs text-muted-foreground">Required for officials</span>
              </div>
              <Input
                type="password"
                name="adminCode"
                placeholder="Enter admin code"
                value={formData.adminCode}
                onChange={handleChange}
                className="w-full bg-input/50 border-border/50 focus:border-primary transition-all"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-lg text-primary-foreground font-semibold h-11 transition-all disabled:opacity-50"
            >
              {loading ? "Authenticating..." : "Access Admin Portal"}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/50"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-card text-muted-foreground">Not an official?</span>
            </div>
          </div>

          {/* User Link */}
          <div className="space-y-3">
            <p className="text-center text-sm text-muted-foreground mb-4">Are you a land owner or citizen?</p>
            <Link href="/auth/user-login" className="block">
              <Button
                variant="outline"
                className="w-full border-border/50 hover:bg-muted/50 bg-transparent transition-all"
              >
                Citizen Portal
              </Button>
            </Link>
          </div>
        </Card>

        {/* Security Notice */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-3 bg-card/50 border border-border/50 rounded-lg">
            <svg className="w-4 h-4 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                clipRule="evenodd"
              />
            </svg>
            <p className="text-xs text-muted-foreground">Secure government access only</p>
          </div>
        </div>
      </div>
    </main>
  )
}
