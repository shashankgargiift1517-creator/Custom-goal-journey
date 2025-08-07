"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, ArrowRight, Save, CheckCircle } from "lucide-react"
import type { CustomGoalData, ReportSuite } from "../types/custom-goal"
import { useLocalStorage } from "../hooks/use-local-storage"
import { MultiSelectDropdown } from "./multi-select-dropdown"
import { CustomGoalRecommendation } from "./custom-goal-recommendation"

const DRAFT_KEY = "adobe-custom-goal-draft"

const mockReportSuites: ReportSuite[] = [
  { id: "rs1", name: "Adobe.com Main Site" },
  { id: "rs2", name: "Adobe Creative Cloud" },
  { id: "rs3", name: "Adobe Experience Cloud" },
  { id: "rs4", name: "Adobe Marketing Cloud" },
]

const mockGoalEvents = [
  { id: "purchase", name: "Purchase" },
  { id: "signup", name: "Sign Up" },
  { id: "download", name: "Download" },
  { id: "video_view", name: "Video View" },
  { id: "form_submit", name: "Form Submit" },
  { id: "page_view", name: "Page View" },
  { id: "add_to_cart", name: "Add to Cart" },
  { id: "Acrobat_Trial_Confirmation_Page", name: "Acrobat_Trial_Confirmation_Page" },
  { id: "Acrobat_Purchase_Confirmation_Page", name: "Acrobat_Purchase_Confirmation_Page" },
  { id: "custom_event_32_300183130", name: "custom_event_32_300183130" },
  { id: "custom_event_34_300183130", name: "custom_event_34_300183130" },
  { id: "custom_event_36_300183130", name: "custom_event_36_300183130" },
  { id: "custom_event_31_300183130", name: "custom_event_31_300183130" },
  { id: "custom_event_35_300183130", name: "custom_event_35_300183130" },
  { id: "custom_event_33_300183130", name: "custom_event_33_300183130" },
]

const initialData: CustomGoalData = {
  advertiserName: "",
  customGoalName: "",
  reportSuiteId: "",
  biddingType: null,
  goalEvents: [],
  assistEvents: [],
  currentStep: 1,
  isComplete: false,
  lastModified: new Date().toISOString(),
}

interface CustomGoalFlowProps {
  onBack: () => void
  prePopulatedData?: any
  onDataUsed?: () => void
}

export function CustomGoalFlow({ onBack, prePopulatedData, onDataUsed }: CustomGoalFlowProps) {
  const [draftData, setDraftData] = useLocalStorage<CustomGoalData>(DRAFT_KEY, initialData)
  const [formData, setFormData] = useState<CustomGoalData>(() => {
    if (prePopulatedData) {
      return {
        ...initialData,
        biddingType: "custom",
        goalEvents: prePopulatedData.goalEvents || [],
        assistEvents: prePopulatedData.assistEvents || [],
        currentStep: 1,
      }
    }
    return draftData
  })
  const [showRecommendationGenerator, setShowRecommendationGenerator] = useState(false)

  useEffect(() => {
    if (prePopulatedData && onDataUsed) {
      onDataUsed()
    }
  }, [prePopulatedData, onDataUsed])

  useEffect(() => {
    setDraftData({ ...formData, lastModified: new Date().toISOString() })
  }, [formData])

  const updateFormData = (updates: Partial<CustomGoalData>) => {
    setFormData((prev) => ({ ...prev, ...updates }))
  }

  const nextStep = () => {
    if (formData.currentStep < getTotalSteps()) {
      updateFormData({ currentStep: formData.currentStep + 1 })
    }
  }

  const prevStep = () => {
    if (formData.currentStep > 1) {
      updateFormData({ currentStep: formData.currentStep - 1 })
    }
  }

  const getTotalSteps = () => {
    if (formData.biddingType === "automated") return 4
    if (formData.biddingType === "custom") return 6
    return 3
  }

  const getStepTitle = () => {
    switch (formData.currentStep) {
      case 1:
        return "Basic Information"
      case 2:
        return "Report Suite Selection"
      case 3:
        return "Bidding Strategy"
      case 4:
        return formData.biddingType === "automated" ? "Select Goal Events" : "Custom Goal Builder"
      case 5:
        return "Select Goal Events"
      case 6:
        return "Assist Events & Weightage"
      default:
        return "Custom Goal Creation"
    }
  }

  const canProceed = () => {
    switch (formData.currentStep) {
      case 1:
        return formData.advertiserName && formData.customGoalName
      case 2:
        return formData.reportSuiteId
      case 3:
        return formData.biddingType
      case 4:
        return formData.biddingType === "automated" ? formData.goalEvents.length > 0 : true
      case 5:
        return formData.goalEvents.length > 0
      case 6:
        return true
      default:
        return false
    }
  }

  const handleSave = async () => {
    console.log("Saving custom goal:", formData)
    updateFormData({ isComplete: true })
    localStorage.removeItem(DRAFT_KEY)
    alert("Custom Goal saved successfully!")
    onBack()
  }

  const addAssistEvent = () => {
    updateFormData({
      assistEvents: [...formData.assistEvents, { event: "", weight: 0.1 }],
    })
  }

  const updateAssistEvent = (index: number, field: "event" | "weight", value: string | number) => {
    const newAssistEvents = [...formData.assistEvents]
    newAssistEvents[index] = { ...newAssistEvents[index], [field]: value }
    updateFormData({ assistEvents: newAssistEvents })
  }

  const removeAssistEvent = (index: number) => {
    const newAssistEvents = formData.assistEvents.filter((_, i) => i !== index)
    updateFormData({ assistEvents: newAssistEvents })
  }

  const handleApplyRecommendation = (recommendationData: any) => {
    console.log("Applying recommendation to new goal:", recommendationData)
    updateFormData({
      goalEvents: recommendationData.chosenGoalEvents,
      assistEvents: recommendationData.recommendation.events.map((e: any) => ({
        event: e.id, // Use full event ID from recommendation
        weight: e.weight,
      })),
    })
    alert("Recommendation applied! Review changes in the form.")
    setShowRecommendationGenerator(false) // Close generator after applying
  }

  const handleScheduleRecommendation = (scheduledRec: any) => {
    alert(`Recommendation run scheduled for "${scheduledRec.customGoalName}". Results will be available shortly.`)
    // No need to close generator here, as the user might want to see the status update
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Create New Custom Goal</h1>
        <p className="text-muted-foreground">
          Step {formData.currentStep} of {getTotalSteps()}: {getStepTitle()}
        </p>
      </div>

      <div className="mb-6">
        <Progress value={(formData.currentStep / getTotalSteps()) * 100} className="w-full" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{getStepTitle()}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {formData.currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="advertiserName">Advertiser Name</Label>
                <Input
                  id="advertiserName"
                  value={formData.advertiserName}
                  onChange={(e) => updateFormData({ advertiserName: e.target.value })}
                  placeholder="Enter advertiser name"
                />
              </div>
              <div>
                <Label htmlFor="customGoalName">Custom Goal Name</Label>
                <Input
                  id="customGoalName"
                  value={formData.customGoalName}
                  onChange={(e) => updateFormData({ customGoalName: e.target.value })}
                  placeholder="Enter custom goal name"
                />
              </div>
            </div>
          )}

          {formData.currentStep === 2 && (
            <div>
              <Label htmlFor="reportSuite">Select Report Suite ID/Name</Label>
              <Select
                value={formData.reportSuiteId}
                onValueChange={(value) => updateFormData({ reportSuiteId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a report suite" />
                </SelectTrigger>
                <SelectContent>
                  {mockReportSuites.map((suite) => (
                    <SelectItem key={suite.id} value={suite.id}>
                      {suite.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {formData.currentStep === 3 && (
            <div>
              <Label>Choose Bidding Strategy</Label>
              <RadioGroup
                value={formData.biddingType || ""}
                onValueChange={(value) => updateFormData({ biddingType: value as "automated" | "custom" })}
                className="mt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="automated" id="automated" />
                  <Label htmlFor="automated" className="flex-1">
                    <div>
                      <div className="font-medium">Automated Bidding (Recommended)</div>
                      <div className="text-sm text-muted-foreground">Let Adobe optimize your bidding automatically</div>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="custom" id="custom" />
                  <Label htmlFor="custom" className="flex-1">
                    <div>
                      <div className="font-medium">Custom Bidding</div>
                      <div className="text-sm text-muted-foreground">Set up custom bidding rules and weightings</div>
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </div>
          )}

          {formData.currentStep === 4 && formData.biddingType === "custom" && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Custom Goal Builder Flow</h3>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-blue-800">
                  You've selected custom bidding. This will allow you to create sophisticated goal configurations with
                  custom weightings and assist events.
                </p>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Generate Recommendation for New Package</CardTitle>
                </CardHeader>
                <CardContent>
                  {!showRecommendationGenerator ? (
                    <div className="flex flex-col items-center justify-center p-4">
                      <p className="text-muted-foreground mb-4">
                        Click below to generate a recommendation for this new custom goal.
                      </p>
                      <Button onClick={() => setShowRecommendationGenerator(true)}>Generate Recommendation</Button>
                    </div>
                  ) : (
                    <CustomGoalRecommendation
                      mode="schedule-new"
                      customGoalName={formData.customGoalName}
                      onScheduleRun={handleScheduleRecommendation}
                      onApplyRecommendation={handleApplyRecommendation} // Changed from onCreateFromRecommendation
                    />
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {((formData.currentStep === 4 && formData.biddingType === "automated") ||
            (formData.currentStep === 5 && formData.biddingType === "custom")) && (
            <div>
              <Label>Select Goal Events</Label>
              <MultiSelectDropdown
                options={mockGoalEvents}
                selectedValues={formData.goalEvents}
                onSelectionChange={(values) => updateFormData({ goalEvents: values })}
                placeholder="Select goal events..."
                className="mt-2"
              />
            </div>
          )}

          {formData.currentStep === 6 && formData.biddingType === "custom" && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <Label>Assist Events & Weightage</Label>
                <Button onClick={addAssistEvent} variant="outline" size="sm">
                  Add Assist Event
                </Button>
              </div>
              <div className="space-y-4">
                {formData.assistEvents.map((assistEvent, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="flex-1">
                      <Select
                        value={assistEvent.event}
                        onValueChange={(value) => updateAssistEvent(index, "event", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select assist event" />
                        </SelectTrigger>
                        <SelectContent>
                          {mockGoalEvents.map((event) => (
                            <SelectItem key={event.id} value={event.id}>
                              {event.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="w-24">
                      <Input
                        type="number"
                        min="0"
                        max="1"
                        step="0.1"
                        value={assistEvent.weight}
                        onChange={(e) => updateAssistEvent(index, "weight", Number.parseFloat(e.target.value))}
                        placeholder="Weight"
                      />
                    </div>
                    <Button onClick={() => removeAssistEvent(index)} variant="outline" size="sm">
                      Remove
                    </Button>
                  </div>
                ))}
                {formData.assistEvents.length === 0 && (
                  <p className="text-muted-foreground text-center py-4">
                    No assist events added yet. Click "Add Assist Event" to get started.
                  </p>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-between mt-6">
        <Button
          onClick={prevStep}
          disabled={formData.currentStep === 1}
          variant="outline"
          className="flex items-center gap-2 bg-transparent"
        >
          <ArrowLeft className="w-4 h-4" />
          Previous
        </Button>

        <div className="flex gap-2">
          {formData.currentStep === getTotalSteps() ? (
            <Button onClick={handleSave} className="flex items-center gap-2">
              <Save className="w-4 h-4" />
              Save Custom Goal
            </Button>
          ) : (
            <Button onClick={nextStep} disabled={!canProceed()} className="flex items-center gap-2">
              Next
              <ArrowRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {draftData.lastModified && !formData.isComplete && (
        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            <CheckCircle className="w-4 h-4 inline mr-1" />
            Draft saved automatically. Last modified: {new Date(draftData.lastModified).toLocaleString()}
          </p>
        </div>
      )}
    </div>
  )
}
