"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs" // Keep Tabs for full mode, but remove for schedule-existing/new
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Download, Clock, CheckCircle, AlertCircle, History } from "lucide-react"
import { MultiSelectDropdown } from "./multi-select-dropdown"
import type { CustomGoalData } from "@/types/custom-goal"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

// Mock data (keeping these consistent with previous versions)
const mockCustomGoals = [
  {
    id: "goal1",
    name: "ADSP_custom_purchase",
    goalEvents: ["purchase", "add_to_cart"],
    assistEvents: [
      { event: "page_view", weight: 0.2 },
      { event: "video_view", weight: 0.3 },
    ],
  },
  {
    id: "goal2",
    name: "ADSP_custom_signup",
    goalEvents: ["signup", "form_submit"],
    biddingStrategy: "custom",
    assistEvents: [
      { event: "page_view", weight: 0.1 },
      { event: "download", weight: 0.4 },
    ],
  },
  {
    id: "goal3",
    name: "ADSP_custom_engagement",
    goalEvents: ["video_view", "download"],
    biddingStrategy: "custom",
    assistEvents: [{ event: "page_view", weight: 0.3 }],
  },
]

const mockPackages = [
  { id: "pkg1", name: "ANZ_CPA_Prospecting" },
  { id: "pkg2", name: "EMEA_Awareness_Campaign" },
  { id: "pkg3", name: "NA_Retargeting_Q4" },
]

const mockReportSuites = [
  { id: "rs1", name: "Adobe.com Main Site" },
  { id: "rs2", name: "Adobe Creative Cloud" },
  { id: "rs3", name: "Adobe Experience Cloud" },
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

// Mock past recommendations, now including customGoalName for filtering
const mockPastRecommendations = [
  {
    id: "rec1",
    scheduledAt: "2025-07-30 07:39",
    advertiserId: "140355",
    advertiserName: "Adobe",
    packageId: "312905",
    runFor: "Existing Custom Goal",
    customGoalName: "ADSP_custom_purchase",
    reportSuiteId: "",
    chosenGoalEvents: ["Acrobat_Trial_Confirmation_Page", "Acrobat_Purchase_Confirmation_Page"],
    predefAssistEvents: [],
    runStatus: "scheduled",
    recommendation: null,
  },
  {
    id: "rec2",
    scheduledAt: "2025-06-26 15:18",
    advertiserId: "168784",
    advertiserName: "BANKERS HEALTHCARE GROUP, LLC D/B/A",
    packageId: "348014",
    runFor: "Existing Custom Goal",
    customGoalName: "ADSP_custom_engagement",
    reportSuiteId: "",
    chosenGoalEvents: ["custom_event_32_300183130", "custom_event_34_300183130"],
    predefAssistEvents: [],
    runStatus: "completed",
    recommendation: {
      events: [
        { id: "custom_event_36_300183130", weight: 0.4 },
        { id: "custom_event_31_300183130", weight: 0.3 },
        { id: "custom_event_35_300183130", weight: 0.2 },
        { id: "custom_event_33_300183130", weight: 0.1 },
      ],
    },
  },
  {
    id: "rec3",
    scheduledAt: "2025-06-26 15:15",
    advertiserId: "168784",
    advertiserName: "BANKERS HEALTHCARE GROUP, LLC D/B/A",
    packageId: "",
    runFor: "New Custom Goal",
    customGoalName: "MyNewGoal_20250626", // Example for a new goal
    reportSuiteId: "300183130",
    chosenGoalEvents: ["custom_event_32_300183130", "custom_event_34_300183130"],
    predefAssistEvents: [],
    runStatus: "completed",
    recommendation: {
      events: [
        { id: "custom_event_36_300183130", weight: 0.4 },
        { id: "custom_event_31_300183130", weight: 0.3 },
        { id: "custom_event_35_300183130", weight: 0.2 },
        { id: "custom_event_33_300183130", weight: 0.1 },
      ],
    },
  },
  {
    id: "rec4",
    scheduledAt: "2025-06-26 10:14",
    advertiserId: "168784",
    advertiserName: "BANKERS HEALTHCARE GROUP, LLC D/B/A",
    packageId: "348014",
    runFor: "Existing Custom Goal",
    customGoalName: "ADSP_custom_purchase",
    reportSuiteId: "",
    chosenGoalEvents: ["custom_event_32_300183130"],
    predefAssistEvents: [],
    runStatus: "scheduled",
    recommendation: null,
  },
  {
    id: "rec5", // New mock for completed existing goal recommendation
    scheduledAt: "2025-07-31 10:00",
    advertiserId: "140355",
    advertiserName: "Adobe",
    packageId: "312905",
    runFor: "Existing Custom Goal",
    customGoalName: "ADSP_custom_purchase",
    reportSuiteId: "",
    chosenGoalEvents: ["purchase", "add_to_cart"],
    predefAssistEvents: [],
    runStatus: "completed",
    recommendation: {
      events: [
        { id: "page_view", weight: 0.6 },
        { id: "video_view", weight: 0.3 },
        { id: "form_submit", weight: 0.1 },
      ],
    },
  },
  {
    id: "rec6", // New mock for completed new goal recommendation
    scheduledAt: "2025-07-31 11:00",
    advertiserId: "168784",
    advertiserName: "BANKERS HEALTHCARE GROUP, LLC D/B/A",
    packageId: "new_pkg_123",
    runFor: "New Custom Goal",
    customGoalName: "MyNewGoal_Test",
    reportSuiteId: "rs1",
    chosenGoalEvents: ["signup", "download"],
    predefAssistEvents: [],
    runStatus: "completed",
    recommendation: {
      events: [
        { id: "page_view", weight: 0.5 },
        { id: "form_submit", weight: 0.3 },
        { id: "add_to_cart", weight: 0.2 },
      ],
    },
  },
  {
    id: "rec7", // NEW: Mock for completed existing goal recommendation for ADSP_custom_signup
    scheduledAt: "2025-08-01 12:00",
    advertiserId: "140355",
    advertiserName: "Adobe",
    packageId: "312905",
    runFor: "Existing Custom Goal",
    customGoalName: "ADSP_custom_signup",
    reportSuiteId: "",
    chosenGoalEvents: ["signup", "form_submit"],
    predefAssistEvents: [],
    runStatus: "completed",
    recommendation: {
      events: [
        { id: "page_view", weight: 0.7 },
        { id: "download", weight: 0.2 },
        { id: "video_view", weight: 0.1 },
      ],
    },
  },
]

interface CustomGoalRecommendationProps {
  mode?: "full" | "schedule-existing" | "schedule-new" | "past-only"
  currentGoal?: CustomGoalData // Used in schedule-existing mode
  customGoalName?: string // Used in schedule-new and past-only mode for filtering
  onScheduleRun?: (scheduledRec: any) => void // Callback for when a run is scheduled
  onApplyRecommendation?: (data: any) => void // Callback for applying recommendation
  onCreateFromRecommendation?: (data: any) => void // Callback for creating new goal from recommendation
}

export function CustomGoalRecommendation({
  mode = "full",
  currentGoal,
  customGoalName,
  onScheduleRun,
  onApplyRecommendation,
  onCreateFromRecommendation,
}: CustomGoalRecommendationProps) {
  const [recommendationTab, setRecommendationTab] = useState("schedule") // Only used in 'full' mode now
  const [runFor, setRunFor] = useState<"existing" | "new">(mode === "schedule-existing" ? "existing" : "new")
  const [selectedGoal, setSelectedGoal] = useState(currentGoal?.id || "")
  const [selectedPackage, setSelectedPackage] = useState("") // This will be removed for 'new' runFor
  const [selectedReportSuite, setSelectedReportSuite] = useState("")
  const [selectedGoalEvents, setSelectedGoalEvents] = useState<string[]>([])
  const [newGoalEvents, setNewGoalEvents] = useState<string[]>([]) // For existing goal recommendations
  const [predefineAssist, setPredefineAssist] = useState("no")
  const [selectedAssistEvents, setSelectedAssistEvents] = useState<string[]>([])
  const [showScheduleForm, setShowScheduleForm] = useState(false) // Reintroduced for sequential flow
  const [showPastRecommendationsDialog, setShowPastRecommendationsDialog] = useState(false) // For dialog

  useEffect(() => {
    if (mode === "schedule-existing" && currentGoal) {
      setSelectedGoal(currentGoal.id)
      setRunFor("existing")
    } else if (mode === "schedule-new") {
      setRunFor("new")
    }
  }, [mode, currentGoal])

  const selectedCustomGoal = mockCustomGoals.find((goal) => goal.id === selectedGoal)

  const handleScheduleRun = () => {
    const newRec = {
      id: `rec${mockPastRecommendations.length + 1}`,
      scheduledAt: new Date().toLocaleString(),
      advertiserId: "140355", // Mock advertiser ID
      advertiserName: "Adobe",
      packageId: runFor === "new" ? selectedPackage : "", // packageId will be empty for new goals
      runFor: runFor === "existing" ? "Existing Custom Goal" : "New Custom Goal",
      customGoalName: runFor === "existing" ? selectedCustomGoal?.name : customGoalName || "New Goal",
      reportSuiteId: runFor === "new" ? selectedReportSuite : "",
      chosenGoalEvents: runFor === "existing" ? newGoalEvents : selectedGoalEvents,
      predefAssistEvents: predefineAssist === "yes" ? selectedAssistEvents : [],
      runStatus: "scheduled",
      recommendation: null,
    }
    mockPastRecommendations.push(newRec) // Add to mock data
    onScheduleRun?.(newRec) // Notify parent
    if (mode === "full") {
      setRecommendationTab("past")
    }
    setShowScheduleForm(false) // Hide form after scheduling, as per new flow
  }

  const handleApplyRecommendationClick = (recommendation: any) => {
    if (onApplyRecommendation) {
      onApplyRecommendation(recommendation)
    } else if (onCreateFromRecommendation) {
      onCreateFromRecommendation(recommendation)
    }
    setShowPastRecommendationsDialog(false) // Close dialog after applying
  }

  // Logic to find the latest recommendation, prioritizing 'completed' with data
  const getLatestRecommendation = () => {
    const targetGoalName = currentGoal?.name || customGoalName
    if (!targetGoalName) return null // No goal name to filter by

    const relevantRecommendations = mockPastRecommendations
      .filter((rec) => rec.customGoalName === targetGoalName)
      .sort((a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime()) // Sort by date descending

    // First, try to find the latest COMPLETED recommendation with output
    const latestCompletedWithOutput = relevantRecommendations.find(
      (rec) => rec.runStatus === "completed" && rec.recommendation,
    )

    if (latestCompletedWithOutput) {
      return latestCompletedWithOutput
    }

    // If no completed with output, return the latest (most recent) recommendation, which might be scheduled
    return relevantRecommendations.length > 0 ? relevantRecommendations[0] : null
  }

  const latestRecommendation = getLatestRecommendation()

  // Filter for the Past Recommendations table based on the current goal's name
  const filteredPastRecommendations =
    currentGoal?.name || customGoalName
      ? mockPastRecommendations.filter((rec) => rec.customGoalName === (currentGoal?.name || customGoalName))
      : mockPastRecommendations

  const renderScheduleNewRecommendation = () => (
    <Card>
      <CardHeader>
        <CardTitle>Schedule New Recommendation</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label>Selected Advertiser: Adobe</Label>
        </div>

        <div className="space-y-4">
          {mode === "full" && (
            <div>
              <Label>Run For</Label>
              <RadioGroup
                value={runFor}
                onValueChange={(value) => setRunFor(value as "existing" | "new")}
                className="flex flex-col space-y-2 mt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="existing" id="existing" />
                  <Label htmlFor="existing">Existing Custom Goal</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="new" id="new" />
                  <Label htmlFor="new">New Custom Goal</Label>
                </div>
              </RadioGroup>
            </div>
          )}

          {runFor === "existing" ? (
            <>
              <div>
                <Label htmlFor="customGoal">Select Custom Goal</Label>
                <Select value={selectedGoal} onValueChange={setSelectedGoal} disabled={mode === "schedule-existing"}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select a custom goal" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockCustomGoals.map((goal) => (
                      <SelectItem key={goal.id} value={goal.id}>
                        {goal.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedCustomGoal && (
                <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                  <div>
                    <Label className="text-sm font-medium">Current Goal Events:</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedCustomGoal.goalEvents.map((event) => (
                        <Badge key={event} variant="outline">
                          {event}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium">Current Assist Events:</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedCustomGoal.assistEvents.length > 0 ? (
                        selectedCustomGoal.assistEvents.map((assist, index) => (
                          <Badge key={index} variant="outline">
                            {assist.event} ({assist.weight})
                          </Badge>
                        ))
                      ) : (
                        <span className="text-sm text-muted-foreground">No assist events</span>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label>Select New Goal Events</Label>
                    <MultiSelectDropdown
                      options={mockGoalEvents}
                      selectedValues={newGoalEvents}
                      onSelectionChange={setNewGoalEvents}
                      placeholder="Select new goal events..."
                      className="mt-2"
                    />
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {/* Removed "Select Package" field as requested */}
              <div>
                <Label htmlFor="reportSuite">Select Report Suite ID</Label>
                <Select value={selectedReportSuite} onValueChange={setSelectedReportSuite}>
                  <SelectTrigger className="mt-2">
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

              <div>
                <Label>Select Goal Events</Label>
                <MultiSelectDropdown
                  options={mockGoalEvents}
                  selectedValues={selectedGoalEvents}
                  onSelectionChange={setSelectedGoalEvents}
                  placeholder="Select goal events..."
                  className="mt-2"
                />
              </div>
            </>
          )}

          <div>
            <Label>Would you like to predefine assist events?</Label>
            <RadioGroup value={predefineAssist} onValueChange={setPredefineAssist} className="flex space-x-4 mt-2">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="no" id="assist-no" />
                <Label htmlFor="assist-no">No</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="yes" id="assist-yes" />
                <Label htmlFor="assist-yes">Yes</Label>
              </div>
            </RadioGroup>
          </div>

          {predefineAssist === "yes" && (
            <div>
              <Label>Select Predefined Assist Events</Label>
              <MultiSelectDropdown
                options={mockGoalEvents}
                selectedValues={selectedAssistEvents}
                onSelectionChange={setSelectedAssistEvents}
                placeholder="Select assist events..."
                className="mt-2"
              />
            </div>
          )}

          <div className="flex justify-between items-center">
            <Button
              onClick={handleScheduleRun}
              disabled={
                (runFor === "existing" && (!selectedGoal || newGoalEvents.length === 0)) ||
                (runFor === "new" && (!selectedReportSuite || selectedGoalEvents.length === 0))
              }
            >
              Schedule Recommendation Run
            </Button>
            {/* This button is now moved outside this render function for schedule-new/existing modes */}
          </div>
        </div>
      </CardContent>
    </Card>
  )

  const renderPastRecommendationsTable = (recommendationsToDisplay: any[]) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Scheduled At</TableHead>
          <TableHead>Advertiser</TableHead>
          <TableHead>Run For</TableHead>
          <TableHead>Custom Goal Name</TableHead>
          <TableHead>Chosen Goal Events</TableHead>
          <TableHead>Recommended Assist Events</TableHead> {/* New column */}
          <TableHead>Run Status</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {recommendationsToDisplay.map((rec) => (
          <TableRow key={rec.id}>
            <TableCell>{rec.scheduledAt}</TableCell>
            <TableCell>{rec.advertiserName}</TableCell>
            <TableCell>{rec.runFor}</TableCell>
            <TableCell>{rec.customGoalName || "-"}</TableCell>
            <TableCell>
              <div className="flex flex-wrap gap-1">
                {rec.chosenGoalEvents.map((event: string, i: number) => (
                  <Badge key={i} variant="outline">
                    {event}
                  </Badge>
                ))}
              </div>
            </TableCell>
            {/* Display Recommended Assist Events */}
            <TableCell>
              {rec.runStatus === "completed" && rec.recommendation && rec.recommendation.events.length > 0 ? (
                <div className="flex flex-wrap gap-1">
                  {rec.recommendation.events.map((assist: any, i: number) => (
                    <Badge key={i} variant="secondary">
                      {assist.id} ({assist.weight})
                    </Badge>
                  ))}
                </div>
              ) : (
                <span className="text-sm text-muted-foreground">
                  {rec.runStatus === "completed" ? "No assist events recommended" : "N/A"}
                </span>
              )}
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                {rec.runStatus === "completed" ? (
                  <CheckCircle className="h-4 w-4 text-green-500" />
                ) : rec.runStatus === "scheduled" ? (
                  <Clock className="h-4 w-4 text-amber-500" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-red-500" />
                )}
                <span className="capitalize">{rec.runStatus}</span>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex gap-2">
                {rec.runStatus === "completed" && (
                  <>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-1" /> Download
                    </Button>
                    <Button size="sm" onClick={() => handleApplyRecommendationClick(rec)}>
                      Apply Recommendation
                    </Button>
                  </>
                )}
                {rec.runStatus === "scheduled" && <span className="text-sm text-muted-foreground">Not Available</span>}
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )

  if (mode === "schedule-existing" || mode === "schedule-new") {
    return (
      <div className="space-y-6">
        {/* Conditional rendering for Schedule New Recommendation form */}
        {showScheduleForm ? (
          renderScheduleNewRecommendation()
        ) : (
          <div className="flex flex-col items-center justify-center p-8 border rounded-lg bg-gray-50">
            <p className="text-lg font-medium mb-4">Generate a new recommendation for this goal.</p>
            <Button onClick={() => setShowScheduleForm(true)}>Generate Recommendation</Button>
          </div>
        )}

        {/* Display latest recommendation status if available */}
        {latestRecommendation && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-base">Latest Recommendation Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2">
                {latestRecommendation.runStatus === "completed" ? (
                  <CheckCircle className="h-4 w-4 text-green-500" />
                ) : latestRecommendation.runStatus === "scheduled" ? (
                  <Clock className="h-4 w-4 text-amber-500" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-red-500" />
                )}
                <span className="capitalize font-medium">{latestRecommendation.runStatus}</span>
                <span className="text-sm text-muted-foreground">
                  {" "}
                  (Scheduled at: {latestRecommendation.scheduledAt})
                </span>
              </div>
              {latestRecommendation.runStatus === "completed" && latestRecommendation.recommendation && (
                <div className="space-y-2">
                  <div>
                    <Label className="text-sm font-medium">Recommended Assist Events:</Label>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {latestRecommendation.recommendation.events.map((assist: any, index: number) => (
                        <Badge key={index} variant="secondary">
                          {assist.id} ({assist.weight})
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button size="sm" onClick={() => handleApplyRecommendationClick(latestRecommendation)}>
                    Apply Changes to Current Goal
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Separate button for Past Recommendations */}
        <div className="flex justify-center mt-6">
          <Button
            variant="outline"
            className="flex items-center gap-2 bg-transparent"
            onClick={() => setShowPastRecommendationsDialog(true)}
          >
            <History className="w-4 h-4" />
            View Past Recommendations for this Goal
          </Button>
        </div>

        {/* Dialog for Past Recommendations */}
        <Dialog open={showPastRecommendationsDialog} onOpenChange={setShowPastRecommendationsDialog}>
          <DialogContent className="max-w-5xl">
            <DialogHeader>
              <DialogTitle>
                Past Recommendations for "{currentGoal?.name || customGoalName || "Current Goal"}"
              </DialogTitle>
            </DialogHeader>
            {renderPastRecommendationsTable(filteredPastRecommendations)}
          </DialogContent>
        </Dialog>
      </div>
    )
  }

  if (mode === "past-only") {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Past Recommendations</CardTitle>
        </CardHeader>
        <CardContent>{renderPastRecommendationsTable(filteredPastRecommendations)}</CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Custom Goal Recommendation</h1>
        <p className="text-muted-foreground">Generate recommendations for custom goal optimization</p>
      </div>

      <Tabs value={recommendationTab} onValueChange={setRecommendationTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="schedule">Schedule New Recommendation</TabsTrigger>
          <TabsTrigger value="past">Past Recommendations</TabsTrigger>
        </TabsList>

        <TabsContent value="schedule" className="space-y-6 mt-6">
          {renderScheduleNewRecommendation()}
        </TabsContent>

        <TabsContent value="past" className="mt-6">
          {renderPastRecommendationsTable(filteredPastRecommendations)}
        </TabsContent>
      </Tabs>
    </div>
  )
}
