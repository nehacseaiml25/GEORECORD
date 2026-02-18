"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

interface Record {
  id: number
  propertyId: string
  ownerName: string
  location: string
  area: string
  status: string
  qrCode: string
  createdAt: string
}

export function RecordsTable({
  records,
  onEditRecord,
  onViewQR,
  onUploadDoc,
  onDeleteRecord,
}: {
  records: Record[]
  onEditRecord?: (record: Record) => void
  onViewQR?: (record: Record) => void
  onUploadDoc?: (record: Record) => void
  onDeleteRecord?: (record: Record) => void
}) {
  if (records.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 mb-4">No records found</p>
        <Link href="/admin/add-record">
          <Button className="bg-primary hover:bg-primary/90">Add First Record</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 font-semibold text-gray-900">Property ID</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-900">Owner</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-900">Location</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-900">Area</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-900">Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
              <td className="py-3 px-4 text-gray-900 font-mono text-sm">{record.propertyId}</td>
              <td className="py-3 px-4 text-gray-900">{record.ownerName}</td>
              <td className="py-3 px-4 text-gray-900">{record.location}</td>
              <td className="py-3 px-4 text-gray-900">{record.area} m²</td>
              <td className="py-3 px-4">
                <span className="inline-block px-3 py-1 rounded-full bg-green-500/10 text-green-700 text-sm font-medium">
                  {record.status}
                </span>
              </td>
              <td className="py-3 px-4">
                <div className="flex gap-2">
                  {onViewQR && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onViewQR(record)}
                      className="border-gray-300 hover:bg-gray-100 text-gray-700"
                    >
                      QR
                    </Button>
                  )}
                  {onEditRecord && (
                    <Button
                      size="sm"
                      onClick={() => onEditRecord(record)}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Edit
                    </Button>
                  )}
                  {onUploadDoc && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onUploadDoc(record)}
                      className="border-green-300 hover:bg-green-50 text-green-700"
                    >
                      Upload
                    </Button>
                  )}
                  {onDeleteRecord && (
                    <Button
                      size="sm"
                      onClick={() => onDeleteRecord(record)}
                      className="bg-red-600 hover:bg-red-700 text-white"
                    >
                      Delete
                    </Button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
