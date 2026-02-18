"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Animated Header */}
      <header className="border-b border-border sticky top-0 z-50 bg-background/80 backdrop-blur-xl">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-br from-primary via-accent to-secondary rounded-xl flex items-center justify-center shadow-2xl animate-float">
              <span className="text-white font-bold text-lg">GR</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                GeoRecord
              </h1>
              <p className="text-xs text-muted-foreground">Land Registry System</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/search">
              <Button variant="ghost" className="text-foreground hover:bg-muted/50 transition-all">
                Public Search
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
        {/* Decorative elements */}
        <div className="absolute top-10 left-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl opacity-30 -z-10"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/20 rounded-full blur-3xl opacity-30 -z-10"></div>

        <div className="text-center mb-24">
          <div className="inline-block mb-6 px-5 py-2.5 bg-primary/15 text-primary rounded-full text-sm font-semibold border border-primary/30 backdrop-blur-sm">
            Secure Government Land Registry
          </div>
          <h2 className="text-5xl sm:text-7xl font-bold text-foreground mb-8 leading-tight text-balance">
            Your Land,{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-gradient-shift">
              Digitally Verified
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            GeoRecord digitizes land ownership with unique Owner IDs, government employee verification, QR codes, and
            complete transparency for citizens and authorities.
          </p>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-20">
          {[
            { icon: "📋", title: "Owner ID System", desc: "Unique identifiers for each landowner" },
            { icon: "👨‍💼", title: "Employee Auth", desc: "Government official verification" },
            { icon: "🔐", title: "Secure Access", desc: "Role-based permissions & audit trails" },
            { icon: "📱", title: "QR Verified", desc: "Instant record verification" },
          ].map((item, i) => (
            <Card key={i} className="p-6 bg-card/50 border-border/50 hover:border-primary/50 transition-all group">
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </Card>
          ))}
        </div>

        <div className="bg-card/50 border border-border rounded-2xl p-12 backdrop-blur-sm">
          <h3 className="text-3xl font-bold text-foreground mb-2 text-center">Access GeoRecord</h3>
          <p className="text-center text-muted-foreground mb-12 text-balance">
            Choose your role to access appropriate features and permissions
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Citizen Portal */}
            <Link href="/auth/user-login" className="group">
              <Card className="p-10 border-border/50 hover:border-accent/50 hover:shadow-2xl transition-all duration-300 cursor-pointer h-full bg-gradient-to-br from-accent/5 to-transparent">
                <div className="flex items-center justify-center w-16 h-16 bg-accent/20 rounded-xl mb-6 group-hover:bg-accent/30 group-hover:scale-110 transition-all">
                  <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                    />
                  </svg>
                </div>
                <h4 className="text-2xl font-bold text-foreground mb-2">Land Owner</h4>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Access your property records, manage ownership details, search other records, and download verified
                  certificates.
                </p>
                <div className="space-y-2 mb-8 text-sm text-muted-foreground">
                  <p>✓ View your properties</p>
                  <p>✓ Search public records</p>
                  <p>✓ Download certificates</p>
                </div>
                <Button className="w-full bg-gradient-to-r from-accent to-secondary hover:shadow-lg text-accent-foreground font-semibold h-12 transition-all">
                  Sign In as Citizen
                </Button>
              </Card>
            </Link>

            {/* Government Admin Portal */}
            <Link href="/auth/admin-login" className="group">
              <Card className="p-10 border-border/50 hover:border-primary/50 hover:shadow-2xl transition-all duration-300 cursor-pointer h-full bg-gradient-to-br from-primary/5 to-transparent">
                <div className="flex items-center justify-center w-16 h-16 bg-primary/20 rounded-xl mb-6 group-hover:bg-primary/30 group-hover:scale-110 transition-all">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M10 6H5a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-5m-4 0V5a2 2 0 10-4 0v1m4 0a2 2 0 104 0m0 0V8a2 2 0 10-4 0v3"
                    />
                  </svg>
                </div>
                <h4 className="text-2xl font-bold text-foreground mb-2">Government Official</h4>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Manage all land records, verify ownership claims, process applications, generate reports, and ensure
                  system integrity.
                </p>
                <div className="space-y-2 mb-8 text-sm text-muted-foreground">
                  <p>✓ Add/Edit records</p>
                  <p>✓ Verify ownership</p>
                  <p>✓ Audit logs</p>
                </div>
                <Button className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-lg text-primary-foreground font-semibold h-12 transition-all">
                  Admin Portal
                </Button>
              </Card>
            </Link>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-20">
          <Card className="p-8 bg-card/50 border-border/50 hover:border-destructive/50 transition-all">
            <h3 className="text-xl font-bold text-foreground mb-3">Transparent</h3>
            <p className="text-muted-foreground">Every record is traceable to the official who created it</p>
          </Card>
          <Card className="p-8 bg-card/50 border-border/50 hover:border-secondary/50 transition-all">
            <h3 className="text-xl font-bold text-foreground mb-3">Secure</h3>
            <p className="text-muted-foreground">Role-based access with complete authentication</p>
          </Card>
          <Card className="p-8 bg-card/50 border-border/50 hover:border-accent/50 transition-all">
            <h3 className="text-xl font-bold text-foreground mb-3">Accessible</h3>
            <p className="text-muted-foreground">Citizens can verify ownership anytime, anywhere</p>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-32 py-12 bg-card/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <h3 className="font-bold text-foreground mb-2">GeoRecord</h3>
              <p className="text-sm text-muted-foreground">
                Owner-ID Based Land Record Management System with Government Authentication
              </p>
            </div>
            <div className="text-center text-sm text-muted-foreground">
              <p>&copy; 2025 GeoRecord System. All rights reserved. Secure by Design.</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
