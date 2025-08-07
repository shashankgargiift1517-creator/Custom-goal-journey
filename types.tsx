export interface EditCustomGoalDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  goal: any
  onSave: (goal: any) => void
}
