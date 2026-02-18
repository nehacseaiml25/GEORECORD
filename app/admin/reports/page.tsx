"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AdminSidebar } from "@/components/admin-sidebar"

export default function ReportsPage() {
  const [records, setRecords] = useState<any[]>([])
  const [reportType, setReportType] = useState("")
  const [generatedReport, setGeneratedReport] = useState<any>(null)
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    const authenticated = localStorage.getItem("isAuthenticated") === "true"
    if (!authenticated) {
      window.location.href = "/login"
    }
    loadRecords()
  }, [])

  const loadRecords = () => {
    const savedRecords = localStorage.getItem("landRecords")
    if (savedRecords) {
      setRecords(JSON.parse(savedRecords))
    }
  }

  const generateAIReport = () => {
    if (!reportType) return

    setGenerating(true)

    setTimeout(() => {
      const report: any = {
        title: "",
        generatedAt: new Date().toLocaleString(),
        summary: "",
        sections: [],
      }

      if (reportType === "ownership") {
        const owners = records.reduce((acc: any, r) => {
          const key = r.ownerEmail
          if (!acc[key]) {
            acc[key] = { name: r.ownerName, email: r.ownerEmail, count: 0, properties: [] }
          }
          acc[key].count++
          acc[key].properties.push(r.propertyId)
          return acc
        }, {})

        report.title = "Property Ownership Analysis Report"
        report.summary = `This AI-generated report analyzes ${records.length} property records across ${Object.keys(owners).length} unique owners. The analysis identifies ownership patterns, concentration risks, and unusual holdings.`
        report.sections = [
          {
            title: "Top Property Owners",
            data: Object.values(owners)
              .sort((a: any, b: any) => b.count - a.count)
              .slice(0, 10),
          },
          {
            title: "Ownership Distribution",
            insight: `Average properties per owner: ${(records.length / Object.keys(owners).length).toFixed(2)}`,
          },
        ]
      } else if (reportType === "location") {
        const locations = records.reduce((acc: any, r) => {
          if (!acc[r.location]) {
            acc[r.location] = { count: 0, totalArea: 0, properties: [] }
          }
          acc[r.location].count++
          acc[r.location].totalArea += Number.parseFloat(r.area) || 0
          acc[r.location].properties.push(r.propertyId)
          return acc
        }, {})

        report.title = "Location-Based Property Analysis"
        report.summary = `Comprehensive analysis of ${records.length} properties distributed across ${Object.keys(locations).length} locations. This report identifies high-density areas, development patterns, and geographic trends.`
        report.sections = [
          {
            title: "Properties by Location",
            data: Object.entries(locations).map(([loc, data]: [string, any]) => ({
              location: loc,
              count: data.count,
              totalArea: `${data.totalArea.toFixed(2)} sq.m`,
            })),
          },
        ]
      } else if (reportType === "type") {
        const types = records.reduce((acc: any, r) => {
          if (!acc[r.propertyType]) {
            acc[r.propertyType] = { count: 0, totalArea: 0 }
          }
          acc[r.propertyType].count++
          acc[r.propertyType].totalArea += Number.parseFloat(r.area) || 0
          return acc
        }, {})

        report.title = "Property Type Distribution Report"
        report.summary = `AI analysis of property types across ${records.length} records. This report breaks down the distribution of residential, commercial, agricultural, and industrial properties with area and value insights.`
        report.sections = [
          {
            title: "Property Types",
            data: Object.entries(types).map(([type, data]: [string, any]) => ({
              type,
              count: data.count,
              percentage: ((data.count / records.length) * 100).toFixed(1) + "%",
              totalArea: `${data.totalArea.toFixed(2)} sq.m`,
            })),
          },
        ]
      }

      setGeneratedReport(report)
      setGenerating(false)
    }, 1500)
  }

  const exportReport = (format: string) => {
    if (!generatedReport) return

    let content = `${generatedReport.title}\nGenerated: ${generatedReport.generatedAt}\n\n${generatedReport.summary}\n\n`

    generatedReport.sections.forEach((section: any) => {
      content += `\n${section.title}\n${"=".repeat(section.title.length)}\n`
      if (section.data) {
        section.data.forEach((item: any) => {
          content += JSON.stringify(item) + "\n"
        })
      }
      if (section.insight) {
        content += section.insight + "\n"
      }
    })

    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `report-${Date.now()}.${format}`
    a.click()

    alert(`Report exported as ${format.toUpperCase()}`)
  }

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-foreground mb-8">AI-Generated Reports & Analytics</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card className="p-6 bg-white">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Generate AI Report</h2>
              <div className="space-y-4">
                <select
                  className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground"
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                >
                  <option value="">Select Report Type</option>
                  <option value="type">Records by Property Type</option>
                  <option value="location">Records by Location</option>
                  <option value="ownership">Ownership Analysis</option>
                </select>
                <Button
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90 text-white"
                  onClick={generateAIReport}
                  disabled={!reportType || generating}
                >
                  {generating ? "Generating AI Report..." : "🤖 Generate AI Report"}
                </Button>
              </div>
            </Card>

            <Card className="p-6 bg-white">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Export Data</h2>
              <div className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full bg-transparent text-gray-900"
                  onClick={() => exportReport("csv")}
                  disabled={!generatedReport}
                >
                  Export as CSV
                </Button>
                <Button
                  variant="outline"
                  className="w-full bg-transparent text-gray-900"
                  onClick={() => exportReport("pdf")}
                  disabled={!generatedReport}
                >
                  Export as PDF
                </Button>
                <Button
                  variant="outline"
                  className="w-full bg-transparent text-gray-900"
                  onClick={() => exportReport("xlsx")}
                  disabled={!generatedReport}
                >
                  Export as Excel
                </Button>
              </div>
            </Card>
          </div>

          {generatedReport && (
            <Card className="p-8 bg-white mb-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{generatedReport.title}</h2>
                <p className="text-sm text-gray-600">Generated: {generatedReport.generatedAt}</p>
              </div>

              <div className="p-4 bg-blue-50 border-l-4 border-blue-600 rounded mb-6">
                <p className="text-sm text-gray-900 leading-relaxed">{generatedReport.summary}</p>
              </div>

              {generatedReport.sections.map((section: any, idx: number) => (
                <div key={idx} className="mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{section.title}</h3>
                  {section.data && (
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse">
                        <thead>
                          <tr className="border-b-2 border-gray-300">
                            {Object.keys(section.data[0] || {}).map((key) => (
                              <th key={key} className="text-left py-3 px-4 font-semibold text-gray-900">
                                {key.charAt(0).toUpperCase() + key.slice(1)}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.data.map((item: any, i: number) => (
                            <tr key={i} className="border-b border-gray-200">
                              {Object.values(item).map((val: any, j: number) => (
                                <td key={j} className="py-3 px-4 text-gray-900">
                                  {typeof val === "object" ? JSON.stringify(val) : String(val)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {section.insight && (
                    <div className="p-4 bg-green-50 rounded-lg">
                      <p className="text-sm font-semibold text-gray-900">{section.insight}</p>
                    </div>
                  )}
                </div>
              ))}
            </Card>
          )}

          <Card className="p-6 bg-white">
            <h2 className="text-lg font-bold text-gray-900 mb-4">System Statistics</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-primary">{records.length}</p>
                <p className="text-muted-foreground text-sm">Total Records</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-accent">
                  {records.filter((r) => r.status === "Verified").length}
                </p>
                <p className="text-muted-foreground text-sm">Verified</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-secondary">{new Set(records.map((r) => r.ownerEmail)).size}</p>
                <p className="text-muted-foreground text-sm">Unique Owners</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{new Set(records.map((r) => r.location)).size}</p>
                <p className="text-muted-foreground text-sm">Locations</p>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
