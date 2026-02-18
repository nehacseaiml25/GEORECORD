"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function UserDashboard() {
  const router = useRouter()
  const [isLoaded, setIsLoaded] = useState(false)
  const [properties, setProperties] = useState<any[]>([])
  const [selectedProperty, setSelectedProperty] = useState<any>(null)
  const [qrModalOpen, setQrModalOpen] = useState(false)
  const [qrData, setQrData] = useState<any>(null)
  const [documentLockerOpen, setDocumentLockerOpen] = useState(false)
  const [privateDocuments, setPrivateDocuments] = useState<any[]>([])
  const [uploadModalOpen, setUploadModalOpen] = useState(false)
  const [uploadDocName, setUploadDocName] = useState("")
  const [uploadDocFile, setUploadDocFile] = useState<File | null>(null)
  const [selectedDocument, setSelectedDocument] = useState<any>(null)

  useEffect(() => {
    const isAuth = localStorage.getItem("isAuthenticated")
    const role = localStorage.getItem("userRole")
    if (!isAuth || role !== "user") {
      router.push("/auth/user-login")
    } else {
      setIsLoaded(true)
      loadUserProperties()
      loadPrivateDocuments()
    }
  }, [router])

  const loadUserProperties = () => {
    const ownerId = localStorage.getItem("ownerId")
    const allRecords = JSON.parse(localStorage.getItem("landRecords") || "[]")
    const userRecords = allRecords.filter((record: any) => record.ownerId === ownerId)
    setProperties(userRecords)
  }

  const loadPrivateDocuments = () => {
    const ownerId = localStorage.getItem("ownerId")
    const allRecords = JSON.parse(localStorage.getItem("landRecords") || "[]")
    const userRecords = allRecords.filter((record: any) => record.ownerId === ownerId)

    const allDocs: any[] = []
    userRecords.forEach((record: any) => {
      if (record.documents && record.documents.length > 0) {
        record.documents.forEach((doc: any) => {
          allDocs.push({ ...doc, propertyId: record.propertyId })
        })
      }
    })
    setPrivateDocuments(allDocs)
  }

  const handleDownloadPrivateDoc = (doc: any) => {
    if (doc.data) {
      const link = document.createElement("a")
      link.href = doc.data
      link.download = doc.fileName
      link.click()
    }
  }

  const handleViewDocument = (doc: any) => {
    setSelectedDocument(doc)
  }

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("userRole")
    localStorage.removeItem("userEmail")
    localStorage.removeItem("ownerId")
    router.push("/")
  }

  const handleViewDetails = (prop: any) => {
    setSelectedProperty(prop)
  }

  const handleViewQR = (prop: any) => {
    setQrData(prop)
    setQrModalOpen(true)
  }

  const handleDownloadDocument = (docType: string, property: any) => {
    const docContent = `
GeoRecord Official Document - ${docType}

Property ID: ${property.propertyId}
Owner Name: ${property.ownerName}
Owner Email: ${property.ownerEmail}
Location: ${property.location}
Address: ${property.address}
Area: ${property.area} sq.m
Property Type: ${property.propertyType}
Status: ${property.status}
Registration Date: ${property.registrationDate}

This is an official document from GeoRecord Land Registry System.
Issued on: ${new Date().toLocaleDateString()}
    `

    const blob = new Blob([docContent], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${docType}_${property.propertyId}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (!isLoaded) return null

  const userEmail = localStorage.getItem("userEmail")
  const ownerId = localStorage.getItem("ownerId")

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border sticky top-0 z-50 bg-background/80 backdrop-blur-xl">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center group-hover:shadow-lg transition-all">
              <span className="text-white font-bold">GR</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">GeoRecord</h1>
              <p className="text-xs text-muted-foreground">Citizen Portal</p>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-foreground">{userEmail}</p>
              <p className="text-xs text-muted-foreground">{ownerId}</p>
            </div>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="border-border/50 hover:bg-destructive/10 hover:border-destructive/50 transition-all bg-transparent"
            >
              Logout
            </Button>
          </div>
        </nav>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-2">Welcome, {userEmail?.split("@")[0]}</h2>
          <p className="text-muted-foreground">View your verified land properties and records</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Link href="/search">
            <Card className="p-8 hover:shadow-2xl transition-all border-border/50 hover:border-accent/50 cursor-pointer group bg-card/50 backdrop-blur-sm">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/30 group-hover:scale-110 transition-all">
                <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-foreground mb-2">Search Records</h3>
              <p className="text-sm text-muted-foreground">Find and verify land ownership records</p>
            </Card>
          </Link>

          <Card className="p-8 hover:shadow-2xl transition-all border-border/50 hover:border-primary/50 cursor-pointer group bg-card/50 backdrop-blur-sm">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/30 group-hover:scale-110 transition-all">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h3 className="font-bold text-foreground mb-2">My Properties</h3>
            <p className="text-sm text-muted-foreground">View your owned land ({properties.length})</p>
          </Card>

          <Card className="p-8 hover:shadow-2xl transition-all border-border/50 hover:border-secondary/50 cursor-pointer group bg-card/50 backdrop-blur-sm">
            <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary/30 group-hover:scale-110 transition-all">
              <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
                />
              </svg>
            </div>
            <h3 className="font-bold text-foreground mb-2">QR Codes</h3>
            <p className="text-sm text-muted-foreground">Access property QR codes</p>
          </Card>

          <Card
            onClick={() => setDocumentLockerOpen(true)}
            className="p-8 hover:shadow-2xl transition-all border-border/50 hover:border-green-500/50 cursor-pointer group bg-card/50 backdrop-blur-sm"
          >
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-500/30 group-hover:scale-110 transition-all">
              <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="font-bold text-foreground mb-2">Document Locker</h3>
            <p className="text-sm text-muted-foreground">Access uploaded documents ({privateDocuments.length})</p>
          </Card>
        </div>

        <Card className="p-8 border-border/50 bg-card/50 backdrop-blur-sm mb-12">
          <h3 className="text-2xl font-bold text-foreground mb-6">Your Properties (Read Only)</h3>

          {properties.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-5.414 5.414a1 1 0 01-.707.293H9.414a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 005.586 13H3"
                  />
                </svg>
              </div>
              <p className="text-lg font-semibold text-foreground mb-2">No Properties Found</p>
              <p className="text-sm text-muted-foreground">You don't have any land records registered yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {properties.map((prop) => (
                <div
                  key={prop.propertyId}
                  className="flex items-center justify-between p-5 bg-muted/20 rounded-lg border border-border/50 hover:border-primary/50 transition-all group"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <p className="font-semibold text-foreground">{prop.location}</p>
                      <span className="inline-block px-2 py-1 bg-green-500/20 text-green-500 text-xs font-semibold rounded-full">
                        {prop.status}
                      </span>
                    </div>
                    <div className="flex gap-4 text-sm text-muted-foreground">
                      <span className="font-mono">ID: {prop.propertyId}</span>
                      <span>Area: {prop.area} sq.m</span>
                      <span>Type: {prop.propertyType}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button
                      onClick={() => handleViewQR(prop)}
                      size="sm"
                      variant="outline"
                      className="border-secondary/50 hover:bg-secondary/10"
                    >
                      View QR
                    </Button>
                    <Button
                      onClick={() => handleViewDetails(prop)}
                      size="sm"
                      className="bg-primary hover:bg-primary/90"
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* View Details Modal - Read Only */}
      {selectedProperty && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto border-border/50 bg-card">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-foreground">Property Details (Read Only)</h2>
                <button
                  onClick={() => setSelectedProperty(null)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  ✕
                </button>
              </div>

              <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                <div className="flex items-center gap-2">
                  <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="font-bold text-green-500">GOVERNMENT VERIFIED PROPERTY</span>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Property ID</label>
                  <div className="p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground font-mono">
                    {selectedProperty.propertyId}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Owner Name</label>
                  <div className="p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground">
                    {selectedProperty.ownerName}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Owner Email</label>
                  <div className="p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground">
                    {selectedProperty.ownerEmail}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Owner ID</label>
                  <div className="p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground font-mono">
                    {selectedProperty.ownerId}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Location</label>
                  <div className="p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground">
                    {selectedProperty.location}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Address</label>
                  <div className="p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground">
                    {selectedProperty.address}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Area (sq.m)</label>
                  <div className="p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground">
                    {selectedProperty.area}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Property Type</label>
                  <div className="p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground">
                    {selectedProperty.propertyType}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Status</label>
                  <div className="p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground">
                    {selectedProperty.status}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Registration Date</label>
                  <div className="p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground">
                    {selectedProperty.registrationDate}
                  </div>
                </div>

                {selectedProperty.gpsCoordinates && (
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-foreground mb-2">GPS Coordinates</label>
                    <div className="p-3 bg-muted/30 rounded-lg border border-border/50 text-foreground font-mono">
                      {selectedProperty.gpsCoordinates}
                    </div>
                  </div>
                )}
              </div>

              <div className="mb-6 p-6 bg-muted/30 rounded-lg border border-border/50">
                <h3 className="font-bold text-foreground mb-4">Property QR Code</h3>
                <div className="flex flex-col items-center">
                  <div className="bg-white p-4 rounded-lg mb-4">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
                        `${window.location.origin}/property/${selectedProperty.propertyId}`,
                      )}`}
                      alt="Property QR Code"
                      className="w-48 h-48"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground text-center">
                    Scan this QR code to view verified property information
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setSelectedProperty(null)} className="flex-1">
                  Close
                </Button>
                <Button
                  onClick={() => handleDownloadDocument("Property Certificate", selectedProperty)}
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  Download Certificate
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {documentLockerOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto border-border/50 bg-card">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Document Locker</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    View and download documents uploaded by government officials
                  </p>
                </div>
                <button
                  onClick={() => setDocumentLockerOpen(false)}
                  className="text-muted-foreground hover:text-foreground text-2xl"
                >
                  ✕
                </button>
              </div>

              {privateDocuments.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-muted/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-muted-foreground"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <p className="text-lg font-semibold text-foreground mb-2">No Documents Available</p>
                  <p className="text-sm text-muted-foreground">
                    No documents have been uploaded for your properties yet.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {privateDocuments.map((doc, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-5 bg-muted/20 rounded-lg border border-border/50 hover:border-green-500/50 transition-all"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                          <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-foreground">{doc.fileName}</p>
                          <p className="text-sm text-muted-foreground mt-1">Property: {doc.propertyId}</p>
                          <p className="text-xs text-muted-foreground mt-1">Uploaded: {doc.uploadedAt || "Recently"}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          onClick={() => handleViewDocument(doc)}
                          size="sm"
                          variant="outline"
                          className="border-primary/50 hover:bg-primary/10"
                        >
                          View
                        </Button>
                        <Button
                          onClick={() => handleDownloadPrivateDoc(doc)}
                          size="sm"
                          className="bg-green-500 hover:bg-green-600 text-white"
                        >
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6">
                <Button
                  variant="outline"
                  onClick={() => setDocumentLockerOpen(false)}
                  className="w-full bg-transparent"
                >
                  Close
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {selectedDocument && (
        <div className="fixed inset-0 bg-black/80 z-[60] flex items-center justify-center p-4">
          <Card className="w-full max-w-5xl max-h-[95vh] overflow-y-auto border-border/50 bg-card">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">{selectedDocument.fileName}</h2>
                  <p className="text-sm text-muted-foreground mt-1">Property: {selectedDocument.propertyId}</p>
                </div>
                <button
                  onClick={() => setSelectedDocument(null)}
                  className="text-muted-foreground hover:text-foreground text-2xl"
                >
                  ✕
                </button>
              </div>

              <div className="bg-muted/30 rounded-lg border border-border/50 p-8 mb-6 min-h-[400px] flex items-center justify-center">
                {selectedDocument.data ? (
                  selectedDocument.fileName.match(/\.(jpg|jpeg|png|gif|svg)$/i) ? (
                    <img
                      src={selectedDocument.data || "/placeholder.svg"}
                      alt={selectedDocument.fileName}
                      className="max-w-full max-h-[500px] object-contain"
                    />
                  ) : selectedDocument.fileName.match(/\.pdf$/i) ? (
                    <iframe src={selectedDocument.data} className="w-full h-[600px] border-0" title="PDF Viewer" />
                  ) : (
                    <div className="text-center">
                      <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                      <p className="text-foreground font-semibold mb-2">Preview not available</p>
                      <p className="text-sm text-muted-foreground">Download the document to view it</p>
                    </div>
                  )
                ) : (
                  <div className="text-center">
                    <p className="text-muted-foreground">No preview available</p>
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setSelectedDocument(null)} className="flex-1">
                  Close
                </Button>
                <Button
                  onClick={() => handleDownloadPrivateDoc(selectedDocument)}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white"
                >
                  Download Document
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {qrModalOpen && qrData && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md border-border/50 bg-card">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-foreground">Property QR Code</h2>
                <button onClick={() => setQrModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                  ✕
                </button>
              </div>

              <div className="flex flex-col items-center mb-6">
                <div className="bg-white p-6 rounded-xl mb-4">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
                      `${window.location.origin}/property/${qrData.propertyId}`,
                    )}`}
                    alt="Property QR Code"
                    className="w-64 h-64"
                  />
                </div>
                <p className="text-center text-sm text-muted-foreground mb-2">Scan to verify: {qrData.propertyId}</p>
                <p className="text-center text-xs text-muted-foreground">{qrData.location}</p>
              </div>

              <Button onClick={() => setQrModalOpen(false)} className="w-full bg-primary hover:bg-primary/90">
                Close
              </Button>
            </div>
          </Card>
        </div>
      )}
    </main>
  )
}
