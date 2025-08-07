"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Edit, Eye, Plus } from "lucide-react"
import { EditCustomGoalDialog } from "./edit-custom-goal-dialog"

// Mock data for existing custom goals
const mockCustomGoals = [
  {
    id: "goal1",
    name: "ADSP_custom_purchase",
    goalEvents: ["purchase", "add_to_cart"],
    biddingStrategy: "automated",
    assistEvents: [],
  },
  {
    id: "goal2",
    name: "ADSP_custom_signup",
    goalEvents: ["signup", "form_submit"],
    biddingStrategy: "custom",
    assistEvents: [
      { event: "page_view", weight: 0.2 },
      { event: "video_view", weight: 0.5 },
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

interface ExistingCustomGoalsProps {
  onAddNewGoal: () => void
  onEditComplete: () => void
}

export function ExistingCustomGoals({ onAddNewGoal, onEditComplete }: ExistingCustomGoalsProps) {
  const [goals] = useState(mockCustomGoals)
  const [editingGoal, setEditingGoal] = useState<any | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  const handleEdit = (goal: any) => {
    setEditingGoal(goal)
    setIsEditDialogOpen(true)
  }

  const handleEditComplete = () => {
    setIsEditDialogOpen(false)
    setEditingGoal(null)
    onEditComplete()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Existing Custom Goals</h1>
        <Button onClick={onAddNewGoal}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Custom Goal
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Custom Goals</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Custom Goal Name</TableHead>
                <TableHead>Goal Events</TableHead>
                <TableHead>Bidding Strategy</TableHead>
                <TableHead>Assist Events</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {goals.map((goal) => (
                <TableRow key={goal.id}>
                  <TableCell className="font-medium">{goal.name}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {goal.goalEvents.map((event) => (
                        <Badge key={event} variant="outline">
                          {event}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={goal.biddingStrategy === "automated" ? "secondary" : "default"}>
                      {goal.biddingStrategy === "automated" ? "Automated" : "Custom"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {goal.biddingStrategy === "automated" ? (
                      <span className="text-sm text-muted-foreground">Auto-selected by algo</span>
                    ) : (
                      <div className="flex flex-wrap gap-1">
                        {goal.assistEvents.map((assist: any, index: number) => (
                          <Badge key={index} variant="outline">
                            {assist.event} ({assist.weight})
                          </Badge>
                        ))}
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => handleEdit(goal)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {editingGoal && (
        <EditCustomGoalDialog
          goal={editingGoal}
          open={isEditDialogOpen}
          onOpenChange={setIsEditDialogOpen}
          onSave={handleEditComplete}
        />
      )}
    </div>
  )
}
