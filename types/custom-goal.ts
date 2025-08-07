export interface CustomGoalData {
  advertiserName: string
  customGoalName: string
  reportSuiteId: string
  biddingType: "automated" | "custom" | null
  goalEvents: string[]
  assistEvents: Array<{
    event: string
    weight: number
  }>
  currentStep: number
  isComplete: boolean
  lastModified: string
}

export interface ReportSuite {
  id: string
  name: string
}

export interface GoalEvent {
  id: string
  name: string
  description: string
}
