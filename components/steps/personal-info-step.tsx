"use client"

import { useFormContext } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { CompleteForm } from "@/lib/validation"

interface PersonalInfoStepProps {
  onNext: () => void
}

export function PersonalInfoStep({ onNext }: PersonalInfoStepProps) {
  const {
    register,
    formState: { errors },
    trigger,
  } = useFormContext<CompleteForm>()

  const handleNext = async () => {
    console.log("Personal info step - Next button clicked")

    // Trigger validation for personal info fields
    const isValid = await trigger(["fullName", "email", "phoneNumber", "dateOfBirth"])

    if (isValid) {
      onNext()
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Personal Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="fullName">Full Name *</Label>
          <Input id="fullName" {...register("fullName")} placeholder="Enter your full name" />
          {errors.fullName && <p className="text-sm text-red-500 mt-1">{errors.fullName.message}</p>}
        </div>

        <div>
          <Label htmlFor="email">Email *</Label>
          <Input id="email" type="email" {...register("email")} placeholder="Enter your email" />
          {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <Label htmlFor="phoneNumber">Phone Number *</Label>
          <Input id="phoneNumber" {...register("phoneNumber")} placeholder="+1-123-456-7890" />
          {errors.phoneNumber && <p className="text-sm text-red-500 mt-1">{errors.phoneNumber.message}</p>}
        </div>

        <div>
          <Label htmlFor="dateOfBirth">Date of Birth *</Label>
          <Input id="dateOfBirth" type="date" {...register("dateOfBirth")} />
          {errors.dateOfBirth && <p className="text-sm text-red-500 mt-1">{errors.dateOfBirth.message}</p>}
        </div>

        <div>
          <Label htmlFor="profilePicture">Profile Picture (Optional)</Label>
          <Input id="profilePicture" type="file" accept=".jpg,.jpeg,.png" {...register("profilePicture")} />
          <p className="text-sm text-gray-500 mt-1">JPG/PNG only, max 2MB</p>
        </div>

        <div className="flex justify-end pt-4">
          <Button onClick={handleNext}>Next</Button>
        </div>
      </CardContent>
    </Card>
  )
}
