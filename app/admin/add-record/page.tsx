"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Textarea } from "@/components/ui/textarea"

const generateAIPropertyID = (location: string, propertyType: string, ownerName: string) => {
  const locationCode = location
    .split(" ")
    .map((word) => word.substring(0, 2).toUpperCase())
    .join("")
    .substring(0, 6)
  const typeCode = propertyType.substring(0, 3).toUpperCase()
  const nameHash = ownerName.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) % 1000
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 8).toUpperCase()
  const checksum = (locationCode + typeCode + nameHash).split("").reduce((a, c) => a + c.charCodeAt(0), 0) % 100

  return `GR-${typeCode}-${locationCode}-${nameHash.toString().padStart(3, "0")}-${timestamp}-${random}-${checksum.toString().padStart(2, "0")}`
}

export default function AddRecordPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    ownerName: "",
    ownerEmail: "",
    location: "",
    area: "",
    address: "",
    propertyType: "",
    registrationDate: "",
    description: "",
    estimatedValue: "",
    latitude: "",
    longitude: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const uniquePropertyId = generateAIPropertyID(formData.location, formData.propertyType, formData.ownerName)

    const ownerId = formData.ownerEmail ? `OID-${btoa(formData.ownerEmail).substr(0, 12).toUpperCase()}` : null

    const records = JSON.parse(localStorage.getItem("landRecords") || "[]")
    const newRecord = {
      id: Date.now(),
      propertyId: uniquePropertyId,
      ownerName: formData.ownerName,
      ownerEmail: formData.ownerEmail,
      ownerId: ownerId,
      location: formData.location,
      area: formData.area,
      address: formData.address,
      propertyType: formData.propertyType,
      registrationDate: formData.registrationDate,
      description: formData.description,
      qrCode: `${window.location.origin}/property/${uniquePropertyId}`,
      status: "Verified",
      createdAt: new Date().toLocaleDateString(),
      createdBy: localStorage.getItem("employeeId"),
      estimatedValue: formData.estimatedValue,
      latitude: formData.latitude,
      longitude: formData.longitude,
      verificationStatus: "Verified",
      lastModified: new Date().toISOString(),
      documents: [], // For admin uploaded documents
    }
    records.push(newRecord)
    localStorage.setItem("landRecords", JSON.stringify(records))

    const activities = JSON.parse(localStorage.getItem("adminActivities") || "[]")
    activities.unshift({
      id: Date.now(),
      type: "Record Added",
      description: `New property record created: ${uniquePropertyId}`,
      timestamp: new Date().toISOString(),
      user: localStorage.getItem("employeeId") || "Admin",
    })
    localStorage.setItem("adminActivities", JSON.stringify(activities.slice(0, 50)))

    router.push("/admin")
  }

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-10">
          <Link
            href="/admin"
            className="inline-flex items-center text-primary hover:text-primary/80 font-semibold mb-6 transition-colors"
          >
            ← Back to Dashboard
          </Link>

          <div className="mb-10">
            <h1 className="text-4xl font-bold text-foreground mb-2">Add New Land Record</h1>
            <p className="text-muted-foreground">Fill in the details to create a new land record in the system</p>
          </div>

          <Card className="p-10 max-w-3xl shadow-lg border-border/50">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                <p className="text-sm font-semibold text-primary mb-1">Property ID</p>
                <p className="text-xs text-muted-foreground">
                  Will be automatically generated using AI algorithm based on property details
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Owner Name</label>
                  <Input
                    type="text"
                    name="ownerName"
                    placeholder="John Doe"
                    value={formData.ownerName}
                    onChange={handleChange}
                    required
                    className="border-border/50 focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Owner Email</label>
                  <Input
                    type="email"
                    name="ownerEmail"
                    placeholder="owner@example.com"
                    value={formData.ownerEmail}
                    onChange={handleChange}
                    required
                    className="border-border/50 focus:border-primary"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Used to link property to owner's account</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Location/Plot</label>
                  <Input
                    type="text"
                    name="location"
                    placeholder="Block A, Plot 5"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    className="border-border/50 focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Area (Sq. Meters)</label>
                  <Input
                    type="text"
                    name="area"
                    placeholder="2500"
                    value={formData.area}
                    onChange={handleChange}
                    required
                    className="border-border/50 focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">Full Address</label>
                <Input
                  type="text"
                  name="address"
                  placeholder="123 Main Street, City"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className="border-border/50 focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Latitude (Optional)</label>
                  <Input
                    type="text"
                    name="latitude"
                    placeholder="40.7128"
                    value={formData.latitude}
                    onChange={handleChange}
                    className="border-border/50 focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Longitude (Optional)</label>
                  <Input
                    type="text"
                    name="longitude"
                    placeholder="-74.0060"
                    value={formData.longitude}
                    onChange={handleChange}
                    className="border-border/50 focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Property Type</label>
                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-border/50 rounded-lg bg-background text-foreground font-medium focus:border-primary focus:outline-none transition-colors"
                    required
                  >
                    <option value="">Select type</option>
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Agricultural">Agricultural</option>
                    <option value="Industrial">Industrial</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Registration Date</label>
                  <Input
                    type="date"
                    name="registrationDate"
                    value={formData.registrationDate}
                    onChange={handleChange}
                    required
                    className="border-border/50 focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">Estimated Value (Optional)</label>
                <Input
                  type="text"
                  name="estimatedValue"
                  placeholder="$500,000"
                  value={formData.estimatedValue}
                  onChange={handleChange}
                  className="border-border/50 focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">Description</label>
                <Textarea
                  name="description"
                  placeholder="Enter property description..."
                  value={formData.description}
                  onChange={handleChange}
                  rows={5}
                  className="border-border/50 focus:border-primary resize-none"
                />
              </div>

              <div className="flex gap-4 pt-6">
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-semibold h-11 shadow-md px-8"
                >
                  Save Record
                </Button>
                <Link href="/admin">
                  <Button variant="outline" className="border-primary/20 hover:bg-primary/5 h-11 bg-transparent">
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </Card>
        </div>
      </main>
    </div>
  )
}
