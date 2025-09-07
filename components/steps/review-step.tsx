"use client"

import { useFormContext } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import type { CompleteForm } from "@/lib/validation"
import { mockManagers } from "@/lib/mock-data"

interface ReviewStepProps {
  onPrev: () => void
  onSubmit: () => void
}

export function ReviewStep({ onPrev, onSubmit }: ReviewStepProps) {
  const {
    watch,
    register,
    formState: { errors },
    trigger,
  } = useFormContext<CompleteForm>()

  const formData = watch()
  const manager = mockManagers.find((m) => m.id === formData.manager)

  const handleSubmit = async () => {
    const isValid = await trigger("confirmInformation")
    if (isValid) {
      onSubmit()
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Review & Submit</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-6">
          <div>
            <h3 className="font-semibold text-lg mb-2">Personal Information</h3>
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <p>
                <strong>Name:</strong> {formData.fullName}
              </p>
              <p>
                <strong>Email:</strong> {formData.email}
              </p>
              <p>
                <strong>Phone:</strong> {formData.phoneNumber}
              </p>
              <p>
                <strong>Date of Birth:</strong> {formData.dateOfBirth}
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-2">Job Details</h3>
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <p>
                <strong>Department:</strong> {formData.department}
              </p>
              <p>
                <strong>Position:</strong> {formData.positionTitle}
              </p>
              <p>
                <strong>Start Date:</strong> {formData.startDate}
              </p>
              <p>
                <strong>Job Type:</strong> {formData.jobType}
              </p>
              <p>
                <strong>Salary:</strong>{" "}
                {formData.jobType === "Contract"
                  ? `$${formData.salaryExpectation}/hour`
                  : `$${formData.salaryExpectation?.toLocaleString()}/year`}
              </p>
              <p>
                <strong>Manager:</strong> {manager?.name}
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-2">Skills & Preferences</h3>
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <p>
                <strong>Skills:</strong> {formData.primarySkills?.join(", ")}
              </p>
              <p>
                <strong>Working Hours:</strong> {formData.workingHoursStart} - {formData.workingHoursEnd}
              </p>
              <p>
                <strong>Remote Work:</strong> {formData.remoteWorkPreference}%
              </p>
              {formData.remoteWorkPreference > 50 && (
                <p>
                  <strong>Manager Approved:</strong> {formData.managerApproved ? "Yes" : "No"}
                </p>
              )}
              {formData.extraNotes && (
                <p>
                  <strong>Notes:</strong> {formData.extraNotes}
                </p>
              )}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-2">Emergency Contact</h3>
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <p>
                <strong>Name:</strong> {formData.contactName}
              </p>
              <p>
                <strong>Relationship:</strong> {formData.relationship}
              </p>
              <p>
                <strong>Phone:</strong> {formData.phoneNumber}
              </p>
              {formData.guardianName && (
                <>
                  <p>
                    <strong>Guardian Name:</strong> {formData.guardianName}
                  </p>
                  <p>
                    <strong>Guardian Phone:</strong> {formData.guardianPhone}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 pt-4 border-t">
          <Checkbox id="confirmInformation" {...register("confirmInformation")} />
          <Label htmlFor="confirmInformation">I confirm all information is correct *</Label>
        </div>
        {errors.confirmInformation && <p className="text-sm text-red-500">{errors.confirmInformation.message}</p>}

        <div className="flex justify-between pt-4">
          <Button variant="outline" onClick={onPrev}>
            Previous
          </Button>
          <Button onClick={handleSubmit}>Submit Application</Button>
        </div>
      </CardContent>
    </Card>
  )
}
