"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AdminSidebar } from "@/components/admin-sidebar"
import { RecordsTable } from "@/components/records-table"
import { Input } from "@/components/ui/input"

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [records, setRecords] = useState<any[]>([])
  const [selectedRecord, setSelectedRecord] = useState<any>(null)
  const [editMode, setEditMode] = useState(false)
  const [formData, setFormData] = useState<any>(null)
  const [uploadDocModalOpen, setUploadDocModalOpen] = useState(false)
  const [selectedRecordForDoc, setSelectedRecordForDoc] = useState<any>(null)
  const [docName, setDocName] = useState("")
  const [docFile, setDocFile] = useState<File | null>(null)
  const [qrModalOpen, setQrModalOpen] = useState(false)
  const [qrRecord, setQrRecord] = useState<any>(null)

  useEffect(() => {
    const authenticated = localStorage.getItem("isAuthenticated") === "true"
    if (!authenticated) {
      window.location.href = "/login"
    } else {
      setIsAuthenticated(true)
      loadRecords()
    }
  }, [])

  const loadRecords = () => {
    const savedRecords = localStorage.getItem("landRecords")
    if (savedRecords) {
      setRecords(JSON.parse(savedRecords))
    }
  }

  const handleEditRecord = (record: any) => {
    setSelectedRecord(record)
    setFormData({ ...record })
    setEditMode(true)
  }

  const handleViewQR = (record: any) => {
    setQrRecord(record)
    setQrModalOpen(true)
  }

  const handleSaveRecord = () => {
    if (selectedRecord && formData) {
      const updatedRecords = records.map((r) => (r.id === selectedRecord.id ? { ...r, ...formData } : r))
      setRecords(updatedRecords)
      localStorage.setItem("landRecords", JSON.stringify(updatedRecords))
      setSelectedRecord(null)
      setEditMode(false)
    }
  }

  const handleUploadDocument = () => {
    if (!selectedRecordForDoc || !docName || !docFile) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const updatedRecords = records.map((r) => {
        if (r.id === selectedRecordForDoc.id) {
          const documents = r.documents || []
          documents.push({
            id: Date.now(),
            name: docName,
            fileName: docFile.name,
            uploadDate: new Date().toISOString(),
            uploadedBy: localStorage.getItem("employeeId") || "Admin",
            data: e.target?.result,
          })
          return { ...r, documents }
        }
        return r
      })
      setRecords(updatedRecords)
      localStorage.setItem("landRecords", JSON.stringify(updatedRecords))

      const activities = JSON.parse(localStorage.getItem("adminActivities") || "[]")
      activities.unshift({
        id: Date.now(),
        type: "Document Uploaded",
        description: `Document "${docName}" uploaded for property ${selectedRecordForDoc.propertyId}`,
        timestamp: new Date().toISOString(),
        user: localStorage.getItem("employeeId") || "Admin",
      })
      localStorage.setItem("adminActivities", JSON.stringify(activities.slice(0, 50)))

      setUploadDocModalOpen(false)
      setDocName("")
      setDocFile(null)
      setSelectedRecordForDoc(null)
    }
    reader.readAsDataURL(docFile)
  }

  if (!isAuthenticated) return null

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
              <p className="text-muted-foreground">Manage and monitor all land records</p>
            </div>
            <Link href="/admin/add-record">
              <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white shadow-md h-11">
                + Add New Record
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            <Card className="p-6 border-border/50 hover:shadow-lg transition-shadow group bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-900 font-medium mb-2">Total Records</p>
                  <p className="text-4xl font-bold text-gray-900">{records.length}</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50 hover:shadow-lg transition-shadow group bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-900 font-medium mb-2">Active Users</p>
                  <p className="text-4xl font-bold text-gray-900">{new Set(records.map((r) => r.ownerEmail)).size}</p>
                </div>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                  <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 12H9m4 0a4 4 0 100-8 4 4 0 000 8zm6 0a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50 hover:shadow-lg transition-shadow group bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-900 font-medium mb-2">Verified</p>
                  <p className="text-4xl font-bold text-accent">
                    {records.filter((r) => r.status === "Verified").length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50 hover:shadow-lg transition-shadow group bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-900 font-medium mb-2">Last Updated</p>
                  <p className="text-2xl font-bold text-gray-900">Today</p>
                </div>
                <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                  <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
            </Card>
          </div>

          <Card className="border-border/50 shadow-md bg-white">
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Records</h2>
              <RecordsTable
                records={records}
                onEditRecord={handleEditRecord}
                onViewQR={handleViewQR}
                onUploadDoc={(record) => {
                  setSelectedRecordForDoc(record)
                  setUploadDocModalOpen(true)
                }}
              />
            </div>
          </Card>
        </div>
      </main>

      {uploadDocModalOpen && selectedRecordForDoc && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md border-border/50 bg-card">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-foreground">Upload Document</h2>
                <button
                  onClick={() => {
                    setUploadDocModalOpen(false)
                    setDocName("")
                    setDocFile(null)
                  }}
                  className="text-muted-foreground hover:text-foreground"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Property: <span className="font-semibold text-foreground">{selectedRecordForDoc.propertyId}</span>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Owner: <span className="font-semibold text-foreground">{selectedRecordForDoc.ownerName}</span>
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Document Name</label>
                  <Input
                    type="text"
                    placeholder="e.g., Tax Assessment 2024"
                    value={docName}
                    onChange={(e) => setDocName(e.target.value)}
                    className="border-border/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Upload File</label>
                  <input
                    type="file"
                    onChange={(e) => setDocFile(e.target.files?.[0] || null)}
                    className="w-full px-3 py-2 border border-border/50 rounded-lg bg-background text-foreground"
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Accepted: PDF, Images, Word documents</p>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => {
                    setUploadDocModalOpen(false)
                    setDocName("")
                    setDocFile(null)
                  }}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button onClick={handleUploadDocument} disabled={!docName || !docFile} className="flex-1 bg-primary">
                  Upload
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {qrModalOpen && qrRecord && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md border-border/50 bg-card">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-foreground">Property QR Code</h2>
                <button onClick={() => setQrModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Property: <span className="font-semibold text-foreground">{qrRecord.propertyId}</span>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Owner: <span className="font-semibold text-foreground">{qrRecord.ownerName}</span>
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg border-2 border-primary/30">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
                      typeof window !== "undefined"
                        ? `${window.location.origin}/property/${qrRecord.propertyId}`
                        : qrRecord.propertyId,
                    )}`}
                    alt="Property QR Code"
                    className="w-full h-auto"
                  />
                </div>

                <p className="text-xs text-muted-foreground text-center">
                  Scan this QR code on any device to view verified property information
                </p>

                <p className="text-xs text-center font-mono text-foreground bg-muted p-2 rounded">
                  {typeof window !== "undefined" ? `${window.location.origin}/property/${qrRecord.propertyId}` : ""}
                </p>
              </div>

              <div className="flex gap-3 mt-6">
                <Button onClick={() => setQrModalOpen(false)} className="flex-1 bg-primary">
                  Close
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {selectedRecord && editMode && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl border-border/50 bg-card max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-foreground">Edit Property Record</h2>
                <button
                  onClick={() => {
                    setSelectedRecord(null)
                    setEditMode(false)
                  }}
                  className="text-muted-foreground hover:text-foreground"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Owner Name</label>
                    <Input
                      type="text"
                      value={formData.ownerName}
                      onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                      className="border-border/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Location</label>
                    <Input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="border-border/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Area (sq.m)</label>
                    <Input
                      type="text"
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                      className="border-border/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Property Type</label>
                    <select
                      value={formData.propertyType}
                      onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                      className="w-full px-3 py-2 border border-border/50 rounded-lg bg-background text-foreground"
                    >
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Agricultural">Agricultural</option>
                      <option value="Industrial">Industrial</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedRecord(null)
                    setEditMode(false)
                  }}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button onClick={handleSaveRecord} className="flex-1 bg-primary">
                  Save Changes
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
