"use client"

import { useState, useCallback } from "react"

export function useFormNavigation(totalSteps: number) {
  const [currentStep, setCurrentStep] = useState(1)
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set())

  const goToStep = useCallback(
    (step: number) => {
      if (step >= 1 && step <= totalSteps) {
        setCurrentStep(step)
      }
    },
    [totalSteps],
  )

  const nextStep = useCallback(() => {
    if (currentStep < totalSteps) {
      setCompletedSteps((prev) => new Set([...prev, currentStep]))
      setCurrentStep((prev) => prev + 1)
    }
  }, [currentStep, totalSteps])

  const prevStep = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
    }
  }, [currentStep])

  const markStepComplete = useCallback((step: number) => {
    setCompletedSteps((prev) => new Set([...prev, step]))
  }, [])

  const isStepComplete = useCallback(
    (step: number) => {
      return completedSteps.has(step)
    },
    [completedSteps],
  )

  return {
    currentStep,
    completedSteps,
    goToStep,
    nextStep,
    prevStep,
    markStepComplete,
    isStepComplete,
  }
}
