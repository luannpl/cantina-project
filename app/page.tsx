"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { LandingPage } from "@/components/landing-page"
import { ParentDashboard } from "@/components/parent-dashboard"
import { CantinaPanel } from "@/components/cantina-panel"
import { AdminDashboard } from "@/components/admin-dashboard"

function AppContent() {
  const { user } = useAuth()
  const [showCantina, setShowCantina] = useState(false)

  if (showCantina) {
    return <CantinaPanel onBack={() => setShowCantina(false)} />
  }

  if (user && user.role === "admin") {
    return <AdminDashboard />
  }

  if (user) {
    return <ParentDashboard />
  }

  return <LandingPage onOpenCantina={() => setShowCantina(true)} />
}

export default function Home() {
  return <AppContent />
}
