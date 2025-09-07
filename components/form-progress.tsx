"use client"

import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface FormProgressProps {
  currentStep: number
  completedSteps: Set<number>
  totalSteps: number
  stepTitles: string[]
  onStepClick: (step: number) => void
}

export function FormProgress({ currentStep, completedSteps, totalSteps, stepTitles, onStepClick }: FormProgressProps) {
  return (
    <div className="w-full py-6">
      <div className="flex items-center justify-between">
        {Array.from({ length: totalSteps }, (_, i) => {
          const stepNumber = i + 1
          const isCompleted = completedSteps.has(stepNumber)
          const isCurrent = currentStep === stepNumber
          const isClickable = stepNumber <= currentStep || isCompleted

          return (
            <div key={stepNumber} className="flex items-center">
              <button
                onClick={() => isClickable && onStepClick(stepNumber)}
                disabled={!isClickable}
                className={cn(
                  "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors",
                  isCompleted && "bg-green-500 border-green-500 text-white",
                  isCurrent && !isCompleted && "border-blue-500 text-blue-600 bg-blue-50",
                  !isCurrent && !isCompleted && !isClickable && "border-gray-300 text-gray-600 bg-gray-50",
                  !isCurrent &&
                    !isCompleted &&
                    isClickable &&
                    "border-gray-500 text-gray-700 bg-gray-50 hover:border-blue-400 hover:bg-blue-50",
                  isClickable && "cursor-pointer",
                )}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <span className="text-sm font-semibold">{stepNumber}</span>
                )}
              </button>

              <div className="ml-3 min-w-0 flex-1">
                <p
                  className={cn(
                    "text-sm font-medium",
                    isCurrent && "text-blue-600",
                    isCompleted && "text-green-600",
                    !isCurrent && !isCompleted && "text-gray-700",
                  )}
                >
                  {stepTitles[i]}
                </p>
              </div>

              {stepNumber < totalSteps && (
                <div className={cn("flex-1 h-0.5 mx-4", isCompleted ? "bg-green-500" : "bg-gray-300")} />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
