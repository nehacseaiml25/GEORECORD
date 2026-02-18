"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const [property, setProperty] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [documents, setDocuments] = useState<any[]>([])

  useEffect(() => {
    const propertyId = params.id
    const records = JSON.parse(localStorage.getItem("landRecords") || "[]")
    const foundProperty = records.find((r: any) => r.propertyId === propertyId)

    setProperty(foundProperty)
    if (foundProperty && foundProperty.documents) {
      setDocuments(foundProperty.documents)
    }
    setLoading(false)
  }, [params.id])

  const handleDownloadDocument = (doc: any) => {
    if (doc.data) {
      const link = document.createElement("a")
      link.href = doc.data
      link.download = doc.fileName
      link.click()
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading property details...</p>
        </div>
      </div>
    )
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center">
          <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-destructive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Property Not Found</h1>
          <p className="text-muted-foreground mb-6">The property ID {params.id} does not exist in our records.</p>
          <Link href="/">
            <Button className="bg-primary">Go to Home</Button>
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <nav className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">GR</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">GeoRecord</h1>
              <p className="text-xs text-muted-foreground">Land Registry System</p>
            </div>
          </Link>
          <Link href="/search">
            <Button variant="outline" className="border-border/50 bg-transparent">
              Search Records
            </Button>
          </Link>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 relative">
          <div className="absolute top-0 right-0 -rotate-12">
            <div className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-2xl border-4 border-green-600 font-bold text-xl">
              ✓ GOVERNMENT VERIFIED
            </div>
          </div>
          <div className="inline-block px-3 py-1 bg-green-500/20 text-green-500 text-sm font-semibold rounded-full mb-4">
            {property.verificationStatus || property.status}
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Official Property Record</h1>
          <p className="text-muted-foreground">Authenticated land ownership information</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <Card className="p-8 border-border/50 shadow-xl">
              <h2 className="text-2xl font-bold text-foreground mb-6">Property Information</h2>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-border/50">
                  <span className="text-muted-foreground font-medium">Property ID</span>
                  <span className="text-foreground font-mono font-semibold">{property.propertyId}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border/50">
                  <span className="text-muted-foreground font-medium">Owner Name</span>
                  <span className="text-foreground font-semibold">{property.ownerName}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border/50">
                  <span className="text-muted-foreground font-medium">Owner Email</span>
                  <span className="text-foreground font-semibold">{property.ownerEmail}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border/50">
                  <span className="text-muted-foreground font-medium">Location</span>
                  <span className="text-foreground font-semibold">{property.location}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border/50">
                  <span className="text-muted-foreground font-medium">Address</span>
                  <span className="text-foreground font-semibold">{property.address}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border/50">
                  <span className="text-muted-foreground font-medium">Area</span>
                  <span className="text-foreground font-semibold">{property.area} sq.m</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border/50">
                  <span className="text-muted-foreground font-medium">Property Type</span>
                  <span className="text-foreground font-semibold">{property.propertyType}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border/50">
                  <span className="text-muted-foreground font-medium">Registration Date</span>
                  <span className="text-foreground font-semibold">{property.registrationDate}</span>
                </div>
                {property.estimatedValue && (
                  <div className="flex justify-between py-3 border-b border-border/50">
                    <span className="text-muted-foreground font-medium">Estimated Value</span>
                    <span className="text-foreground font-semibold">{property.estimatedValue}</span>
                  </div>
                )}
              </div>
            </Card>

            {property.latitude && property.longitude && (
              <Card className="p-8 border-border/50 shadow-xl">
                <h2 className="text-2xl font-bold text-foreground mb-6">Land Location Map</h2>
                <div className="rounded-lg overflow-hidden border-2 border-border">
                  <iframe
                    width="100%"
                    height="400"
                    frameBorder="0"
                    style={{ border: 0 }}
                    src={`https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${property.latitude},${property.longitude}&zoom=18&maptype=satellite`}
                    allowFullScreen
                    title="Property Location"
                  ></iframe>
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  Satellite view of property location: {property.latitude}, {property.longitude}
                </p>
              </Card>
            )}

            {documents.length > 0 && (
              <Card className="p-8 border-border/50 shadow-xl">
                <h2 className="text-2xl font-bold text-foreground mb-6">Official Documents</h2>
                <div className="space-y-3">
                  {documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between p-4 bg-muted/20 rounded-lg border border-border/50 hover:border-primary/50 transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{doc.name}</p>
                          <p className="text-sm text-muted-foreground">
                            Uploaded: {new Date(doc.uploadDate).toLocaleDateString()}
                          </p>
                          <p className="text-xs text-muted-foreground">By: {doc.uploadedBy}</p>
                        </div>
                      </div>
                      <Button
                        onClick={() => handleDownloadDocument(doc)}
                        size="sm"
                        className="bg-primary hover:bg-primary/90"
                      >
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {property.description && (
              <Card className="p-8 border-border/50">
                <h2 className="text-2xl font-bold text-foreground mb-4">Description</h2>
                <p className="text-foreground leading-relaxed">{property.description}</p>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card className="p-6 border-border/50 shadow-xl">
              <h3 className="text-lg font-bold text-foreground mb-4">Scannable QR Code</h3>
              <div className="bg-white p-4 rounded-lg border-2 border-primary/30">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
                    typeof window !== "undefined"
                      ? `${window.location.origin}/property/${property.propertyId}`
                      : property.propertyId,
                  )}`}
                  alt="Property QR Code"
                  className="w-full h-auto"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-3 text-center">
                Scan with any QR reader to view verified property information
              </p>
            </Card>

            <Card className="p-6 border-border/50 bg-gradient-to-br from-green-50 to-green-100 border-green-500/30">
              <h3 className="text-lg font-bold text-foreground mb-4">Verification Status</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm text-foreground font-semibold">Government Verified</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm text-foreground font-semibold">Ownership Authenticated</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm text-foreground font-semibold">Records Current & Valid</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm text-foreground font-semibold">Documents Uploaded</span>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50">
              <h3 className="text-lg font-bold text-foreground mb-4">Last Modified</h3>
              <p className="text-sm text-muted-foreground">
                {property.lastModified ? new Date(property.lastModified).toLocaleDateString() : property.createdAt}
              </p>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
