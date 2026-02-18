"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function UserLoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")

    if (!formData.email || !formData.password) {
      setError("Please fill in all fields")
      return
    }

    if (!formData.email.includes("@")) {
      setError("Please enter a valid email")
      return
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    setLoading(true)
    // Simulate auth delay
    setTimeout(() => {
      const ownerId = `OID-${btoa(formData.email).substr(0, 12).toUpperCase()}`
      localStorage.setItem("isAuthenticated", "true")
      localStorage.setItem("userRole", "user")
      localStorage.setItem("userEmail", formData.email)
      localStorage.setItem("ownerId", ownerId)
      window.location.href = "/user/dashboard"
    }, 500)
  }

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl -z-10 opacity-40 animate-float"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 opacity-40"></div>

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
            <div className="w-14 h-14 bg-gradient-to-br from-accent via-secondary to-cyan-500 rounded-xl flex items-center justify-center shadow-xl">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
                Land Owner
              </h1>
              <p className="text-xs text-muted-foreground">Citizen Portal</p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-foreground mb-2">Welcome Back</h2>
          <p className="text-muted-foreground mb-8">Sign in to manage your land properties and view records</p>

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
              <label className="block text-sm font-semibold text-foreground mb-2.5">Email Address</label>
              <Input
                type="email"
                name="email"
                placeholder="owner@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-input/50 border-border/50 focus:border-accent transition-all"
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
                className="w-full bg-input/50 border-border/50 focus:border-accent transition-all"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-accent to-secondary hover:shadow-lg text-accent-foreground font-semibold h-11 transition-all disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/50"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-card text-muted-foreground">Don't have access?</span>
            </div>
          </div>

          {/* Admin Link */}
          <div className="space-y-3">
            <p className="text-center text-sm text-muted-foreground mb-4">Are you a government official?</p>
            <Link href="/auth/admin-login" className="block">
              <Button
                variant="outline"
                className="w-full border-border/50 hover:bg-muted/50 bg-transparent transition-all"
              >
                Government Admin Portal
              </Button>
            </Link>
          </div>
        </Card>

        {/* Demo Info */}
        <div className="mt-8 text-center">
          <p className="text-xs text-muted-foreground">Demo: Use any email and password to sign in</p>
        </div>
      </div>
    </main>
  )
}
