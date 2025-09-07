"use client"

import { useState } from "react"
import { useForm, FormProvider } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { completeFormSchema, type CompleteForm } from "@/lib/validation"
import { useFormNavigation } from "@/hooks/use-form-navigation"
import { FormProgress } from "@/components/form-progress"
import { PersonalInfoStep } from "@/components/steps/personal-info-step"
import { JobDetailsStep } from "@/components/steps/job-details-step"
import { SkillsStep } from "@/components/steps/skills-step"
import { EmergencyContactStep } from "@/components/steps/emergency-contact-step"
import { ReviewStep } from "@/components/steps/review-step"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const stepTitles = ["Personal Info", "Job Details", "Skills & Preferences", "Emergency Contact", "Review & Submit"]

export default function OnboardingForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const methods = useForm<CompleteForm>({
    resolver: zodResolver(completeFormSchema),
    mode: "onBlur",
    defaultValues: {
      primarySkills: [],
      skillExperience: {},
      remoteWorkPreference: 0,
      managerApproved: false,
      confirmInformation: false,
    },
  })

  const { currentStep, completedSteps, goToStep, nextStep, prevStep, markStepComplete } = useFormNavigation(5)

  const handleStepComplete = async () => {
    console.log("Attempting to complete step:", currentStep)

    let fieldsToValidate: (keyof CompleteForm)[] = []

    switch (currentStep) {
      case 1:
        fieldsToValidate = ["fullName", "email", "phoneNumber", "dateOfBirth"]
        break
      case 2:
        fieldsToValidate = ["department", "positionTitle", "startDate", "jobType", "salaryExpectation", "manager"]
        break
      case 3:
        fieldsToValidate = ["primarySkills", "workingHoursStart", "workingHoursEnd", "remoteWorkPreference"]
        break
      case 4:
        fieldsToValidate = ["contactName", "relationship","phoneNumber"]
        break
      case 5:
        fieldsToValidate = ["confirmInformation"]
        break
    }

    console.log(" Validating fields:", fieldsToValidate)
    const isValid = await methods.trigger(fieldsToValidate)
    console.log(" Validation result:", isValid)

    if (isValid) {
      markStepComplete(currentStep)
      nextStep()
    } else {
      console.log(" Validation errors:", methods.formState.errors)
    }
  }

  const handleSubmit = async () => {
    console.log(" Attempting final form submission")
    const isValid = await methods.trigger()

    if (isValid) {
      const formData = methods.getValues()
      console.log("Form submitted:", formData)
      setIsSubmitted(true)
    } else {
      console.log("Final validation failed:", methods.formState.errors)
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-2xl mx-auto px-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-center text-green-600">Application Submitted Successfully!</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600">
                Thank you for completing the onboarding form. Your application has been submitted and will be reviewed
                shortly.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <FormProvider {...methods}>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-center mb-2">Employee Onboarding</h1>
            <p className="text-gray-600 text-center">Complete all steps to submit your application</p>
          </div>

          <FormProgress
            currentStep={currentStep}
            completedSteps={completedSteps}
            totalSteps={5}
            stepTitles={stepTitles}
            onStepClick={goToStep}
          />

          <div className="mt-8">
            {currentStep === 1 && <PersonalInfoStep onNext={handleStepComplete} />}
            {currentStep === 2 && <JobDetailsStep onNext={handleStepComplete} onPrev={prevStep} />}
            {currentStep === 3 && <SkillsStep onNext={handleStepComplete} onPrev={prevStep} />}
            {currentStep === 4 && <EmergencyContactStep onNext={handleStepComplete} onPrev={prevStep} />}
            {currentStep === 5 && <ReviewStep onPrev={prevStep} onSubmit={handleSubmit} />}
          </div>
        </div>
      </div>
    </FormProvider>
  )
}
