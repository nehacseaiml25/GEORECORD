"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { SearchResults } from "@/components/search-results"

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [searchType, setSearchType] = useState("propertyId")
  const [results, setResults] = useState<any[]>([])
  const [searched, setSearched] = useState(false)

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const records = JSON.parse(localStorage.getItem("landRecords") || "[]")

    const filtered = records.filter((record: any) => {
      switch (searchType) {
        case "propertyId":
          return record.propertyId?.toLowerCase().includes(searchTerm.toLowerCase())
        case "owner":
          return record.ownerName?.toLowerCase().includes(searchTerm.toLowerCase())
        case "location":
          return record.location?.toLowerCase().includes(searchTerm.toLowerCase())
        case "address":
          return record.address?.toLowerCase().includes(searchTerm.toLowerCase())
        default:
          return false
      }
    })

    setResults(filtered)
    setSearched(true)
  }

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border/50 sticky top-0 z-10 bg-background/95 backdrop-blur-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-11 h-11 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">GR</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                GeoRecord
              </h1>
              <p className="text-xs text-muted-foreground">Land Records</p>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="outline" className="border-primary/20 hover:bg-primary/5 bg-transparent">
                Home
              </Button>
            </Link>
            <Link href="/login">
              <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white shadow-md">
                Admin
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-foreground mb-4 text-balance">Find Land Records</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Search for detailed information about land properties using our advanced filtering system
          </p>
        </div>

        {/* Search Form */}
        <Card className="p-8 mb-12 shadow-lg border-border/50">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <select
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
                className="flex-1 px-4 py-3 border border-border/50 rounded-lg bg-background text-foreground font-medium focus:border-primary focus:outline-none transition-colors"
              >
                <option value="propertyId">🏠 Property ID</option>
                <option value="owner">👤 Owner Name</option>
                <option value="location">📍 Location</option>
                <option value="address">🏢 Address</option>
              </select>
              <Input
                type="text"
                placeholder="Enter your search term..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 border-border/50 focus:border-primary text-base"
              />
              <Button
                type="submit"
                className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-semibold shadow-md px-8 h-11"
              >
                Search
              </Button>
            </div>
          </form>
        </Card>

        {/* Results */}
        <SearchResults results={results} searched={searched} />
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-32 py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-muted-foreground text-sm">
            <p>&copy; 2025 GeoRecord System. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
