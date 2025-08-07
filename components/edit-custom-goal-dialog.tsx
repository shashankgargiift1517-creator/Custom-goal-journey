"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { MultiSelectDropdown } from "@/components/multi-select-dropdown"
import { CustomGoalRecommendation } from "@/components/custom-goal-recommendation"
import { Plus, Minus } from "lucide-react"
import type { EditCustomGoalDialogProps } from "@/types"

// Mock goal events (re-added for clarity, though it's also in CustomGoalRecommendation)
const availableGoalEvents = [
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

export function EditCustomGoalDialog({ open, onOpenChange, goal, onSave }: EditCustomGoalDialogProps) {
  const [editedGoal, setEditedGoal] = useState({ ...goal }) // Ensure a copy is used
  const [activeTab, setActiveTab] = useState("details")

  const handleGoalEventChange = (selectedValues: string[]) => {
    setEditedGoal({ ...editedGoal, goalEvents: selectedValues })
  }

  const handleAssistEventSelection = (index: number, eventId: string) => {
    const newAssistEvents = [...editedGoal.assistEvents]
    newAssistEvents[index] = { ...newAssistEvents[index], event: eventId }
    setEditedGoal({ ...editedGoal, assistEvents: newAssistEvents })
  }

  const handleAssistEventWeightChange = (index: number, weight: number) => {
    const newAssistEvents = [...editedGoal.assistEvents]
    newAssistEvents[index] = { ...newAssistEvents[index], weight: weight }
    setEditedGoal({ ...editedGoal, assistEvents: newAssistEvents })
  }

  const handleAddAssistEvent = () => {
    setEditedGoal({
      ...editedGoal,
      assistEvents: [...editedGoal.assistEvents, { event: "", weight: 0.1 }],
    })
  }

  const handleRemoveAssistEvent = (index: number) => {
    const newAssistEvents = [...editedGoal.assistEvents]
    newAssistEvents.splice(index, 1)
    setEditedGoal({
      ...editedGoal,
      assistEvents: newAssistEvents,
    })
  }

  const handleSave = () => {
    console.log("Saving edited goal:", editedGoal)
    onSave(editedGoal)
  }

  const handleApplyRecommendation = (recommendationData: any) => {
    console.log("Applying recommendation to goal:", editedGoal.name, recommendationData)
    setEditedGoal((prev: any) => ({
      ...prev,
      goalEvents: recommendationData.chosenGoalEvents, // Use chosenGoalEvents from recommendation
      assistEvents: recommendationData.recommendation.events.map((e: any) => ({
        event: e.id, // Use full event ID from recommendation
        weight: e.weight,
      })),
    }))
    setActiveTab("details") // Switch back to details tab after applying
    alert("Recommendation applied! Review changes in Goal Details tab.")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Edit Custom Goal: {goal.name}</DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="details">Goal Details</TabsTrigger>
            <TabsTrigger value="recommendation">Goal Recommendation</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="space-y-6 py-4">
            <div>
              <Label htmlFor="goalName">Custom Goal Name</Label>
              <Input
                id="goalName"
                value={editedGoal.name}
                onChange={(e) => setEditedGoal({ ...editedGoal, name: e.target.value })}
                className="mt-1"
              />
            </div>

            <Card>
              <CardHeader className="py-4">
                <CardTitle className="text-base">Goal Events</CardTitle>
              </CardHeader>
              <CardContent>
                <MultiSelectDropdown
                  options={availableGoalEvents}
                  selectedValues={editedGoal.goalEvents}
                  onSelectionChange={handleGoalEventChange}
                  placeholder="Select goal events..."
                />
              </CardContent>
            </Card>

            {editedGoal.biddingStrategy === "custom" && (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between py-4">
                  <CardTitle className="text-base">Assist Events & Weights</CardTitle>
                  <Button variant="outline" size="sm" onClick={handleAddAssistEvent}>
                    <Plus className="h-4 w-4 mr-2" /> Add Assist Event
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {editedGoal.assistEvents.map((assist: any, index: number) => (
                      <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                        <div className="flex-1">
                          <Label>Event</Label>
                          <Select
                            value={assist.event}
                            onValueChange={(value) => handleAssistEventSelection(index, value)}
                          >
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select assist event" />
                            </SelectTrigger>
                            <SelectContent>
                              {availableGoalEvents.map((event) => (
                                <SelectItem key={event.id} value={event.id}>
                                  {event.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="w-24">
                          <Label>Weight</Label>
                          <Input
                            type="number"
                            min="0"
                            max="1"
                            step="0.1"
                            value={assist.weight}
                            onChange={(e) => handleAssistEventWeightChange(index, Number(e.target.value))}
                            className="mt-1"
                          />
                        </div>
                        <Button
                          variant="outline"
                          size="icon"
                          className="mt-6 bg-transparent"
                          onClick={() => handleRemoveAssistEvent(index)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    {editedGoal.assistEvents.length === 0 && (
                      <p className="text-muted-foreground text-center py-4">
                        No assist events added yet. Click "Add Assist Event" to get started.
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="recommendation" className="mt-6">
            <CustomGoalRecommendation
              mode="schedule-existing"
              currentGoal={goal}
              onApplyRecommendation={handleApplyRecommendation}
            />
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
