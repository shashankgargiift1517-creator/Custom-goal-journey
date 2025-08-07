"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Check, ChevronDown, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface Option {
  id: string
  name: string
}

interface MultiSelectDropdownProps {
  options: Option[]
  selectedValues: string[]
  onSelectionChange: (values: string[]) => void
  placeholder?: string
  className?: string
}

export function MultiSelectDropdown({
  options,
  selectedValues,
  onSelectionChange,
  placeholder = "Select items...",
  className,
}: MultiSelectDropdownProps) {
  const [open, setOpen] = useState(false)

  const handleSelect = (optionId: string) => {
    if (selectedValues.includes(optionId)) {
      onSelectionChange(selectedValues.filter((id) => id !== optionId))
    } else {
      onSelectionChange([...selectedValues, optionId])
    }
  }

  const handleRemove = (optionId: string) => {
    onSelectionChange(selectedValues.filter((id) => id !== optionId))
  }

  const selectedOptions = options.filter((option) => selectedValues.includes(option.id))

  return (
    <div className={cn("space-y-2", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between bg-transparent"
          >
            {selectedValues.length === 0
              ? placeholder
              : `${selectedValues.length} item${selectedValues.length > 1 ? "s" : ""} selected`}
            <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0">
          <Command>
            <CommandInput placeholder="Search events..." />
            <CommandList>
              <CommandEmpty>No events found.</CommandEmpty>
              <CommandGroup className="max-h-64 overflow-auto">
                {options.map((option) => (
                  <CommandItem key={option.id} onSelect={() => handleSelect(option.id)}>
                    <Check
                      className={cn("mr-2 h-4 w-4", selectedValues.includes(option.id) ? "opacity-100" : "opacity-0")}
                    />
                    {option.name}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {selectedOptions.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedOptions.map((option) => (
            <Badge key={option.id} variant="secondary" className="flex items-center gap-1">
              {option.name}
              <X className="h-3 w-3 cursor-pointer" onClick={() => handleRemove(option.id)} />
            </Badge>
          ))}
        </div>
      )}
    </div>
  )
}
