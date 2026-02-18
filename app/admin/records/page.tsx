"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AdminSidebar } from "@/components/admin-sidebar"
import { RecordsTable } from "@/components/records-table"
import { Textarea } from "@/components/ui/textarea"

export default function RecordsPage() {
  const [records, setRecords] = useState<any[]>([])
  const [editingRecord, setEditingRecord] = useState<any>(null)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [recordToDelete, setRecordToDelete] = useState<any>(null)

  useEffect(() => {
    const authenticated = localStorage.getItem("isAuthenticated") === "true"
    if (!authenticated) {
      window.location.href = "/login"
    } else {
      loadRecords()
    }
  }, [])

  const loadRecords = () => {
    const savedRecords = localStorage.getItem("landRecords")
    if (savedRecords) {
      setRecords(JSON.parse(savedRecords))
    }
  }

  const handleDeleteRecord = (record: any) => {
    setRecordToDelete(record)
    setDeleteModalOpen(true)
  }

  const confirmDelete = () => {
    const updatedRecords = records.filter((r) => r.id !== recordToDelete.id)
    localStorage.setItem("landRecords", JSON.stringify(updatedRecords))
    setRecords(updatedRecords)
    setDeleteModalOpen(false)
    setRecordToDelete(null)
  }

  const handleEditRecord = (record: any) => {
    setEditingRecord({ ...record })
    setEditModalOpen(true)
  }

  const handleSaveEdit = () => {
    const updatedRecords = records.map((r) => (r.id === editingRecord.id ? editingRecord : r))
    localStorage.setItem("landRecords", JSON.stringify(updatedRecords))
    setRecords(updatedRecords)
    setEditModalOpen(false)
    setEditingRecord(null)
  }

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-foreground">All Records</h1>
            <Link href="/admin/add-record">
              <Button className="bg-primary hover:bg-primary/90">Add New Record</Button>
            </Link>
          </div>

          <Card className="bg-white">
            <div className="p-6">
              <RecordsTable records={records} onEditRecord={handleEditRecord} onDeleteRecord={handleDeleteRecord} />
            </div>
          </Card>
        </div>
      </main>

      {editModalOpen && editingRecord && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto border-border/50 bg-card">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-foreground">Edit Property Record</h2>
                <button
                  onClick={() => setEditModalOpen(false)}
                  className="text-muted-foreground hover:text-foreground text-2xl"
                >
                  ✕
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Property ID</label>
                  <input
                    type="text"
                    value={editingRecord.propertyId}
                    onChange={(e) => setEditingRecord({ ...editingRecord, propertyId: e.target.value })}
                    className="w-full p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Owner Name</label>
                  <input
                    type="text"
                    value={editingRecord.ownerName}
                    onChange={(e) => setEditingRecord({ ...editingRecord, ownerName: e.target.value })}
                    className="w-full p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Owner Email</label>
                  <input
                    type="email"
                    value={editingRecord.ownerEmail || ""}
                    onChange={(e) => setEditingRecord({ ...editingRecord, ownerEmail: e.target.value })}
                    className="w-full p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Owner ID</label>
                  <input
                    type="text"
                    value={editingRecord.ownerId || ""}
                    onChange={(e) => setEditingRecord({ ...editingRecord, ownerId: e.target.value })}
                    className="w-full p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Location/Plot</label>
                  <input
                    type="text"
                    value={editingRecord.location}
                    onChange={(e) => setEditingRecord({ ...editingRecord, location: e.target.value })}
                    className="w-full p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Address</label>
                  <input
                    type="text"
                    value={editingRecord.address || ""}
                    onChange={(e) => setEditingRecord({ ...editingRecord, address: e.target.value })}
                    className="w-full p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Area (sq.m)</label>
                  <input
                    type="text"
                    value={editingRecord.area}
                    onChange={(e) => setEditingRecord({ ...editingRecord, area: e.target.value })}
                    className="w-full p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Property Type</label>
                  <select
                    value={editingRecord.propertyType}
                    onChange={(e) => setEditingRecord({ ...editingRecord, propertyType: e.target.value })}
                    className="w-full p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground"
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Agricultural">Agricultural</option>
                    <option value="Industrial">Industrial</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Status</label>
                  <select
                    value={editingRecord.status}
                    onChange={(e) => setEditingRecord({ ...editingRecord, status: e.target.value })}
                    className="w-full p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground"
                  >
                    <option value="Verified">Verified</option>
                    <option value="Pending">Pending</option>
                    <option value="Under Review">Under Review</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Registration Date</label>
                  <input
                    type="text"
                    value={editingRecord.registrationDate}
                    onChange={(e) => setEditingRecord({ ...editingRecord, registrationDate: e.target.value })}
                    className="w-full p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Estimated Value</label>
                  <input
                    type="text"
                    value={editingRecord.estimatedValue || ""}
                    onChange={(e) => setEditingRecord({ ...editingRecord, estimatedValue: e.target.value })}
                    className="w-full p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground resize-none"
                    placeholder="$500,000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Latitude</label>
                  <input
                    type="text"
                    value={editingRecord.latitude || ""}
                    onChange={(e) => setEditingRecord({ ...editingRecord, latitude: e.target.value })}
                    className="w-full p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground"
                    placeholder="40.7128"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Longitude</label>
                  <input
                    type="text"
                    value={editingRecord.longitude || ""}
                    onChange={(e) => setEditingRecord({ ...editingRecord, longitude: e.target.value })}
                    className="w-full p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground"
                    placeholder="-74.0060"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-foreground mb-2">GPS Coordinates</label>
                  <input
                    type="text"
                    value={editingRecord.gpsCoordinates || ""}
                    onChange={(e) => setEditingRecord({ ...editingRecord, gpsCoordinates: e.target.value })}
                    className="w-full p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-foreground mb-2">Description</label>
                  <Textarea
                    value={editingRecord.description || ""}
                    onChange={(e) => setEditingRecord({ ...editingRecord, description: e.target.value })}
                    className="w-full p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground resize-none"
                    rows={4}
                    placeholder="Enter property description..."
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setEditModalOpen(false)} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={handleSaveEdit} className="flex-1 bg-primary hover:bg-primary/90">
                  Save Changes
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {deleteModalOpen && recordToDelete && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md border-border/50 bg-card">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-foreground">Confirm Delete</h2>
                <button
                  onClick={() => setDeleteModalOpen(false)}
                  className="text-muted-foreground hover:text-foreground text-2xl"
                >
                  ✕
                </button>
              </div>

              <div className="mb-6">
                <p className="text-foreground mb-4">Are you sure you want to delete this property record?</p>
                <div className="p-4 bg-destructive/10 rounded-lg border border-destructive/30">
                  <p className="font-mono text-sm text-foreground mb-1">
                    <strong>Property ID:</strong> {recordToDelete.propertyId}
                  </p>
                  <p className="text-sm text-foreground mb-1">
                    <strong>Owner:</strong> {recordToDelete.ownerName}
                  </p>
                  <p className="text-sm text-foreground">
                    <strong>Location:</strong> {recordToDelete.location}
                  </p>
                </div>
                <p className="text-destructive text-sm mt-4">This action cannot be undone.</p>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setDeleteModalOpen(false)} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={confirmDelete} className="flex-1 bg-destructive hover:bg-destructive/90">
                  Delete Record
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
