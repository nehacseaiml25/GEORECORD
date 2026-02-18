"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface SearchResult {
  id: number
  propertyId: string
  ownerName: string
  location: string
  area: string
  address: string
  propertyType: string
  status: string
  qrCode: string
  createdAt: string
}

export function SearchResults({ results, searched }: { results: SearchResult[]; searched: boolean }) {
  if (!searched) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">Enter search criteria to begin</p>
      </div>
    )
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">No records found matching your search</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <p className="text-muted-foreground">Found {results.length} record(s)</p>
      {results.map((record) => (
        <Card key={record.id} className="p-6 hover:shadow-lg transition-shadow">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">{record.propertyId}</h3>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-medium text-foreground">Owner:</span>{" "}
                  <span className="text-muted-foreground">{record.ownerName}</span>
                </p>
                <p>
                  <span className="font-medium text-foreground">Location:</span>{" "}
                  <span className="text-muted-foreground">{record.location}</span>
                </p>
                <p>
                  <span className="font-medium text-foreground">Address:</span>{" "}
                  <span className="text-muted-foreground">{record.address}</span>
                </p>
                <p>
                  <span className="font-medium text-foreground">Area:</span>{" "}
                  <span className="text-muted-foreground">{record.area} m²</span>
                </p>
              </div>
            </div>
            <div>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-medium text-foreground">Type:</span>{" "}
                  <span className="text-muted-foreground">{record.propertyType}</span>
                </p>
                <p>
                  <span className="font-medium text-foreground">Status:</span>{" "}
                  <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
                    {record.status}
                  </span>
                </p>
                <p>
                  <span className="font-medium text-foreground">QR Code:</span>{" "}
                  <span className="text-muted-foreground font-mono">{record.qrCode}</span>
                </p>
                <p>
                  <span className="font-medium text-foreground">Registered:</span>{" "}
                  <span className="text-muted-foreground">{record.createdAt}</span>
                </p>
              </div>
              <div className="mt-4">
                <Button className="bg-primary hover:bg-primary/90">View Full Details</Button>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
