"use client"

import { useFormContext, useWatch } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { CompleteForm } from "@/lib/validation"
import { relationships } from "@/lib/mock-data"

interface EmergencyContactStepProps {
  onNext: () => void
  onPrev: () => void
}

export function EmergencyContactStep({ onNext, onPrev }: EmergencyContactStepProps) {
  const {
    register,
    formState: { errors },
    trigger,
    setValue,
    control,
  } = useFormContext<CompleteForm>()

  const dateOfBirth = useWatch({ control, name: "dateOfBirth" })

  const isUnder21 = dateOfBirth
    ? (() => {
        const birthDate = new Date(dateOfBirth)
        const today = new Date()
        const age = today.getFullYear() - birthDate.getFullYear()
        return age < 21
      })()
    : false

  const handleNext = async () => {
    const fieldsToValidate = ["contactName", "relationship", "phoneNumber"]
    if (isUnder21) {
      fieldsToValidate.push("guardianName", "guardianPhone")
    }

    const isValid = await trigger(fieldsToValidate as any)
    if (isValid) {
      onNext()
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Emergency Contact</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="contactName">Contact Name *</Label>
          <Input id="contactName" {...register("contactName")} placeholder="Enter contact name" />
          {errors.contactName && <p className="text-sm text-red-500 mt-1">{errors.contactName.message}</p>}
        </div>

        <div>
          <Label htmlFor="relationship">Relationship *</Label>
          <Select onValueChange={(value) => setValue("relationship", value as any)}>
            <SelectTrigger>
              <SelectValue placeholder="Select relationship" />
            </SelectTrigger>
            <SelectContent>
              {relationships.map((rel) => (
                <SelectItem key={rel} value={rel}>
                  {rel}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.relationship && <p className="text-sm text-red-500 mt-1">{errors.relationship.message}</p>}
        </div>

        <div>
          <Label htmlFor="phoneNumber">Phone Number *</Label>
          <Input id="phoneNumber" {...register("phoneNumber")} placeholder="+1-123-456-7890" />
          {errors.phoneNumber && <p className="text-sm text-red-500 mt-1">{errors.phoneNumber.message}</p>}
        </div>

        {isUnder21 && (
          <>
            <div className="border-t pt-4">
              <h3 className="text-lg font-medium mb-4">Guardian Contact (Required for under 21)</h3>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="guardianName">Guardian Name *</Label>
                  <Input id="guardianName" {...register("guardianName")} placeholder="Enter guardian name" />
                  {errors.guardianName && <p className="text-sm text-red-500 mt-1">{errors.guardianName.message}</p>}
                </div>

                <div>
                  <Label htmlFor="guardianPhone">Guardian Phone *</Label>
                  <Input id="guardianPhone" {...register("guardianPhone")} placeholder="+1-123-456-7890" />
                  {errors.guardianPhone && <p className="text-sm text-red-500 mt-1">{errors.guardianPhone.message}</p>}
                </div>
              </div>
            </div>
          </>
        )}

        <div className="flex justify-between pt-4">
          <Button variant="outline" onClick={onPrev}>
            Previous
          </Button>
          <Button onClick={handleNext}>Next</Button>
        </div>
      </CardContent>
    </Card>
  )
}
