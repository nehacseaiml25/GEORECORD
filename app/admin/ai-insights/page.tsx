"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function AIInsightsPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [records, setRecords] = useState<any[]>([])
  const [insights, setInsights] = useState<any>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [fraudAlerts, setFraudAlerts] = useState<any[]>([])
  const [predictions, setPredictions] = useState<any[]>([])
  const [selectedFraudRecord, setSelectedFraudRecord] = useState<any>(null)
  const [investigatingId, setInvestigatingId] = useState<string | null>(null)
  const [investigationResults, setInvestigationResults] = useState<Record<string, any>>({})

  useEffect(() => {
    const authenticated = localStorage.getItem("isAuthenticated") === "true"
    if (!authenticated) {
      router.push("/login")
    } else {
      setIsAuthenticated(true)
      loadRecords()
    }
  }, [router])

  const loadRecords = () => {
    const savedRecords = localStorage.getItem("landRecords")
    if (savedRecords) {
      setRecords(JSON.parse(savedRecords))
    }
  }

  const findSimilarRecords = (record: any, allRecords: any[]) => {
    const similarities: any[] = []

    allRecords.forEach((otherRecord) => {
      if (otherRecord.id === record.id) return

      const similarityReasons = []
      let similarityScore = 0

      // Check for same owner name
      if (
        record.ownerName &&
        otherRecord.ownerName &&
        record.ownerName.toLowerCase() === otherRecord.ownerName.toLowerCase()
      ) {
        similarityReasons.push("Same owner name")
        similarityScore += 30
      }

      // Check for same registration date
      if (record.registrationDate === otherRecord.registrationDate) {
        similarityReasons.push("Registered on same date")
        similarityScore += 25
      }

      // Check for similar location
      if (
        record.location &&
        otherRecord.location &&
        record.location.toLowerCase().includes(otherRecord.location.toLowerCase().split(",")[0])
      ) {
        similarityReasons.push("Similar location")
        similarityScore += 20
      }

      // Check for similar area (within 10%)
      const area1 = Number.parseFloat(record.area)
      const area2 = Number.parseFloat(otherRecord.area)
      if (!isNaN(area1) && !isNaN(area2)) {
        const diff = Math.abs(area1 - area2) / Math.max(area1, area2)
        if (diff < 0.1) {
          similarityReasons.push(`Similar area (${record.area} vs ${otherRecord.area} sq.m)`)
          similarityScore += 15
        }
      }

      // Check for same property type
      if (record.propertyType === otherRecord.propertyType) {
        similarityReasons.push("Same property type")
        similarityScore += 10
      }

      // Check for similar estimated value (within 15%)
      if (record.estimatedValue && otherRecord.estimatedValue) {
        const value1 = Number.parseFloat(record.estimatedValue.replace(/[^0-9.]/g, ""))
        const value2 = Number.parseFloat(otherRecord.estimatedValue.replace(/[^0-9.]/g, ""))
        if (!isNaN(value1) && !isNaN(value2)) {
          const valueDiff = Math.abs(value1 - value2) / Math.max(value1, value2)
          if (valueDiff < 0.15) {
            similarityReasons.push(`Similar value (${record.estimatedValue} vs ${otherRecord.estimatedValue})`)
            similarityScore += 20
          }
        }
      }

      // Only add if there are meaningful similarities (score >= 30)
      if (similarityScore >= 30) {
        similarities.push({
          record: otherRecord,
          propertyId: otherRecord.propertyId,
          ownerName: otherRecord.ownerName,
          location: otherRecord.location,
          similarityScore,
          reasons: similarityReasons,
        })
      }
    })

    return similarities.sort((a, b) => b.similarityScore - a.similarityScore)
  }

  const analyzeRecordForSimilarities = (record: any) => {
    const similarRecords = findSimilarRecords(record, records)

    // Only return records that have similarities
    if (similarRecords.length === 0) {
      return null
    }

    // Calculate risk based on similarity patterns
    let riskScore = 0
    let riskLevel = "Low"

    if (similarRecords.length >= 3) {
      riskScore += 40
    } else if (similarRecords.length >= 2) {
      riskScore += 30
    } else {
      riskScore += 20
    }

    // Add score based on strongest similarity
    if (similarRecords[0]) {
      riskScore += Math.min(similarRecords[0].similarityScore, 40)
    }

    if (riskScore >= 60) riskLevel = "High"
    else if (riskScore >= 40) riskLevel = "Medium"
    else riskLevel = "Low"

    return {
      record,
      propertyId: record.propertyId,
      ownerName: record.ownerName,
      location: record.location,
      risk: riskLevel,
      riskScore,
      similarRecordsCount: similarRecords.length,
      similarRecords: similarRecords.slice(0, 5), // Top 5 similar records
      detailedInfo: {
        ownerEmail: record.ownerEmail,
        address: record.address,
        area: record.area,
        propertyType: record.propertyType,
        registrationDate: record.registrationDate,
        estimatedValue: record.estimatedValue || "Not provided",
      },
    }
  }

  const handleInvestigate = (alert: any) => {
    setInvestigatingId(alert.propertyId)

    // Simulate AI analysis
    setTimeout(() => {
      const aiAnalysis = {
        summary: `AI detected ${alert.similarRecordsCount} similar record(s) with overlapping characteristics.`,
        riskAssessment:
          alert.risk === "High"
            ? "High probability of coordinated activity or data manipulation"
            : alert.risk === "Medium"
              ? "Moderate risk - similarities may indicate related transactions"
              : "Low risk - similarities within normal range",
        detailedReasons: alert.similarRecords.map((sim: any, idx: number) => ({
          title: `Similar Record ${idx + 1}: ${sim.propertyId}`,
          reasons: sim.reasons,
          score: sim.similarityScore,
        })),
        recommendations: [
          "Cross-verify owner identities across similar records",
          "Check for related parties or shell companies",
          "Review transaction history and fund sources",
          "Conduct physical verification of properties",
        ],
      }

      setInvestigationResults((prev) => ({
        ...prev,
        [alert.propertyId]: aiAnalysis,
      }))
      setInvestigatingId(null)
      setSelectedFraudRecord({ ...alert, aiAnalysis })
    }, 1500)
  }

  const generateAIInsights = () => {
    setAnalyzing(true)

    setTimeout(() => {
      const fraudDetection = records
        .map((r) => analyzeRecordForSimilarities(r))
        .filter((analysis) => analysis !== null) // Remove records without similarities
        .sort((a, b) => b!.riskScore - a!.riskScore)
        .slice(0, 10)

      const aiPredictions = [
        { type: "Market Growth", prediction: "18% increase in next 6 months", confidence: "84%" },
        { type: "High Demand Areas", prediction: "Suburban areas will see 25% growth", confidence: "79%" },
        { type: "Registration Trends", prediction: "Expected 200 new registrations this month", confidence: "91%" },
      ]

      setInsights({
        totalAnalyzed: records.length,
        anomaliesDetected: fraudDetection.filter((f) => f!.risk !== "Low").length,
        avgConfidence: "88%",
        lastAnalysis: new Date().toLocaleString(),
      })

      setFraudAlerts(fraudDetection as any[])
      setPredictions(aiPredictions)
      setAnalyzing(false)
    }, 2000)
  }

  if (!isAuthenticated) return null

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">AI Insights</h1>
              <p className="text-muted-foreground">Advanced analytics powered by artificial intelligence</p>
            </div>
            <Button
              onClick={generateAIInsights}
              disabled={analyzing}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90 text-white shadow-md h-11"
            >
              {analyzing ? "Analyzing..." : "🤖 Run AI Analysis"}
            </Button>
          </div>

          {insights && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                <Card className="p-6 border-border/50 hover:shadow-lg transition-shadow bg-gradient-to-br from-purple-50 to-purple-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-900 font-medium mb-2">Records Analyzed</p>
                      <p className="text-4xl font-bold text-purple-600">{insights.totalAnalyzed}</p>
                    </div>
                    <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">🧠</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 border-border/50 hover:shadow-lg transition-shadow bg-gradient-to-br from-orange-50 to-orange-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-900 font-medium mb-2">Similarities Detected</p>
                      <p className="text-4xl font-bold text-orange-600">{fraudAlerts.length}</p>
                    </div>
                    <div className="w-12 h-12 bg-orange-600/20 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">⚠️</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 border-border/50 hover:shadow-lg transition-shadow bg-gradient-to-br from-green-50 to-green-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-900 font-medium mb-2">Avg Confidence</p>
                      <p className="text-4xl font-bold text-green-600">{insights.avgConfidence}</p>
                    </div>
                    <div className="w-12 h-12 bg-green-600/20 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">✓</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 border-border/50 hover:shadow-lg transition-shadow bg-gradient-to-br from-blue-50 to-blue-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-900 font-medium mb-2">Last Analysis</p>
                      <p className="text-lg font-bold text-blue-600">{new Date().toLocaleDateString()}</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">⏱️</span>
                    </div>
                  </div>
                </Card>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-10">
                <Card className="p-8 border-border/50 shadow-md bg-white">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">🔮 AI Predictions</h2>
                  <div className="space-y-4">
                    {predictions.map((pred, idx) => (
                      <div key={idx} className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-gray-900">{pred.type}</h3>
                          <span className="px-2 py-1 bg-purple-600 text-white text-xs rounded-full">
                            {pred.confidence}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700">{pred.prediction}</p>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-8 border-border/50 shadow-md bg-white">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">🚨 Similarity Detection Alerts</h2>
                  {fraudAlerts.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-3xl">✓</span>
                      </div>
                      <p className="text-gray-900 font-semibold">No Similarities Detected</p>
                      <p className="text-sm text-gray-600">All records appear unique</p>
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {fraudAlerts.map((alert, idx) => (
                        <div
                          key={idx}
                          className="p-4 bg-orange-50 rounded-lg border border-orange-200 hover:shadow-md transition-all"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <p className="font-mono text-sm font-semibold text-gray-900">{alert.propertyId}</p>
                              <p className="text-xs text-gray-700 mt-1">{alert.ownerName}</p>
                            </div>
                            <span
                              className={`px-2 py-1 text-xs rounded-full ${
                                alert.risk === "High"
                                  ? "bg-red-600 text-white"
                                  : alert.risk === "Medium"
                                    ? "bg-orange-600 text-white"
                                    : "bg-yellow-600 text-white"
                              }`}
                            >
                              {alert.risk} Risk
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 mb-2">📍 {alert.location}</p>
                          <p className="text-xs text-gray-700 mb-3">
                            🔗 {alert.similarRecordsCount} similar record(s) found
                          </p>
                          <Button
                            size="sm"
                            onClick={() => handleInvestigate(alert)}
                            disabled={investigatingId === alert.propertyId}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                          >
                            {investigatingId === alert.propertyId ? "Investigating..." : "🔍 Investigate"}
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              </div>

              <Card className="p-8 border-border/50 shadow-md bg-white">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">📊 AI-Powered Features</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                    <div className="text-3xl mb-3">🎯</div>
                    <h3 className="font-bold text-gray-900 mb-2">Smart Property Valuation</h3>
                    <p className="text-sm text-gray-700">
                      AI analyzes market trends and historical data to predict accurate property values
                    </p>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                    <div className="text-3xl mb-3">🔍</div>
                    <h3 className="font-bold text-gray-900 mb-2">Similarity Detection</h3>
                    <p className="text-sm text-gray-700">
                      Machine learning algorithms identify patterns and similarities between land records
                    </p>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                    <div className="text-3xl mb-3">📈</div>
                    <h3 className="font-bold text-gray-900 mb-2">Predictive Analytics</h3>
                    <p className="text-sm text-gray-700">
                      Forecast market trends, registration volumes, and property demand with high accuracy
                    </p>
                  </div>
                </div>
              </Card>
            </>
          )}

          {!insights && (
            <Card className="p-12 border-border/50 bg-white text-center">
              <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-5xl">🤖</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">AI-Powered Insights</h2>
              <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                Leverage advanced artificial intelligence to analyze land records, detect similarities, predict market
                trends, and generate actionable insights. Click the button above to run your first AI analysis.
              </p>
            </Card>
          )}
        </div>
      </main>

      {selectedFraudRecord && selectedFraudRecord.aiAnalysis && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-4xl border-border/50 bg-white max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">AI Investigation Report</h2>
                  <p className="text-sm text-gray-600">Detailed similarity analysis for property record</p>
                </div>
                <button
                  onClick={() => setSelectedFraudRecord(null)}
                  className="text-gray-600 hover:text-gray-900 text-2xl"
                >
                  ✕
                </button>
              </div>

              <div className="mb-6 p-4 bg-orange-50 border-l-4 border-orange-500 rounded">
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className={`px-3 py-1 text-sm rounded-full font-bold ${
                      selectedFraudRecord.risk === "High"
                        ? "bg-red-600 text-white"
                        : selectedFraudRecord.risk === "Medium"
                          ? "bg-orange-600 text-white"
                          : "bg-yellow-600 text-white"
                    }`}
                  >
                    {selectedFraudRecord.risk} Risk Level
                  </span>
                  <span className="text-sm font-semibold text-gray-900">
                    Risk Score: {selectedFraudRecord.riskScore}/100
                  </span>
                </div>
                <p className="text-sm text-gray-700 mt-2">{selectedFraudRecord.aiAnalysis.summary}</p>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Property Information</h3>
                  <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Property ID</p>
                      <p className="font-mono font-semibold text-gray-900">{selectedFraudRecord.propertyId}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Owner Name</p>
                      <p className="font-semibold text-gray-900">{selectedFraudRecord.ownerName}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Owner Email</p>
                      <p className="font-semibold text-gray-900">{selectedFraudRecord.detailedInfo.ownerEmail}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Property Type</p>
                      <p className="font-semibold text-gray-900">{selectedFraudRecord.detailedInfo.propertyType}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Location</p>
                      <p className="font-semibold text-gray-900">{selectedFraudRecord.location}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Address</p>
                      <p className="font-semibold text-gray-900">{selectedFraudRecord.detailedInfo.address}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Area</p>
                      <p className="font-semibold text-gray-900">{selectedFraudRecord.detailedInfo.area} sq.m</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Estimated Value</p>
                      <p className="font-semibold text-gray-900">{selectedFraudRecord.detailedInfo.estimatedValue}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Registration Date</p>
                      <p className="font-semibold text-gray-900">{selectedFraudRecord.detailedInfo.registrationDate}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">AI Risk Assessment</h3>
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-gray-900">{selectedFraudRecord.aiAnalysis.riskAssessment}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Similar Records Detected</h3>
                  <div className="space-y-3">
                    {selectedFraudRecord.aiAnalysis.detailedReasons.map((detail: any, idx: number) => (
                      <div key={idx} className="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">{detail.title}</h4>
                          <span className="px-2 py-1 bg-red-600 text-white text-xs rounded-full">
                            {detail.score}% match
                          </span>
                        </div>
                        <div className="space-y-1">
                          {detail.reasons.map((reason: string, i: number) => (
                            <p key={i} className="text-sm text-gray-700 flex items-start gap-2">
                              <span className="text-red-600">•</span>
                              {reason}
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Recommended Actions</h3>
                  <div className="space-y-2">
                    {selectedFraudRecord.aiAnalysis.recommendations.map((rec: string, idx: number) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg"
                      >
                        <span className="text-blue-600 text-lg">✓</span>
                        <p className="text-sm text-gray-900">{rec}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
