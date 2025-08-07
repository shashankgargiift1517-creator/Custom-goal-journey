"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { AdvertiserSettings } from "./components/advertiser-settings"
import { ExistingCustomGoals } from "./components/existing-custom-goals"
import { CustomGoalFlow } from "./components/custom-goal-flow"

type ActiveSection =
  | "general"
  | "targeting"
  | "conversion-tracking"
  | "validation"
  | "custom-goal-existing"
  | "custom-goal-create"
  | "custom-goal-recommendation" // This will be integrated into other flows

export default function AdobeAdvertisingInterface() {
  const [activeSection, setActiveSection] = useState<ActiveSection>("general")

  const sidebarItems = [
    { id: "general" as const, label: "General" },
    { id: "targeting" as const, label: "Targeting" },
    { id: "conversion-tracking" as const, label: "Conversion Tracking" },
    { id: "validation" as const, label: "Validation" },
    { id: "custom-goal-existing" as const, label: "Custom Goal" }, // Single entry for Custom Goal
  ]

  const renderContent = () => {
    switch (activeSection) {
      case "general":
        return <AdvertiserSettings />
      case "custom-goal-existing":
        return (
          <ExistingCustomGoals
            onAddNewGoal={() => setActiveSection("custom-goal-create")}
            onEditComplete={() => setActiveSection("custom-goal-existing")}
          />
        )
      case "custom-goal-create":
        return <CustomGoalFlow onBack={() => setActiveSection("custom-goal-existing")} />
      case "targeting":
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold">Targeting</h1>
            <p className="text-muted-foreground">Configure your targeting settings here.</p>
          </div>
        )
      case "conversion-tracking":
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold">Conversion Tracking</h1>
            <p className="text-muted-foreground">Set up conversion tracking for your campaigns.</p>
          </div>
        )
      case "validation":
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold">Validation</h1>
            <p className="text-muted-foreground">Validate your advertiser settings and configuration.</p>
          </div>
        )
      default:
        return <AdvertiserSettings />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="font-semibold">Adobe Advertising</span>
            </div>
            <nav className="flex items-center gap-6 ml-8">
              <span className="text-sm font-medium bg-gray-100 px-3 py-1 rounded">DSP</span>
              <span className="text-sm text-gray-600">Search, Social & Commerce</span>
              <span className="text-sm text-gray-600">Creative</span>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="search"
              placeholder="Jump to campaign"
              className="px-3 py-1 border border-gray-300 rounded text-sm w-48"
            />
            <span className="text-sm text-gray-600">Canary Environment</span>
            <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-73px)]">
          <div className="p-4">
            <div className="mb-6">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">ADVERTISER SETTINGS</h2>
              <h3 className="text-lg font-semibold">Adobe</h3>
            </div>

            <nav className="space-y-1">
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    activeSection === item.id ||
                      (item.id === "custom-goal-existing" && activeSection.startsWith("custom-goal"))
                      ? "bg-gray-100 text-gray-900"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="max-w-6xl">{renderContent()}</div>
        </main>
      </div>

      {/* Footer Actions */}
      <div className="fixed bottom-0 right-0 p-6">
        <div className="flex gap-3">
          <Button variant="outline">Cancel</Button>
          <Button>Save</Button>
        </div>
      </div>
    </div>
  )
}
