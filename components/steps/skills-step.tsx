"use client"

import { useFormContext, useWatch } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import type { CompleteForm } from "@/lib/validation"
import { skillsByDepartment } from "@/lib/mock-data"

interface SkillsStepProps {
  onNext: () => void
  onPrev: () => void
}

export function SkillsStep({ onNext, onPrev }: SkillsStepProps) {
  const {
    register,
    formState: { errors },
    trigger,
    setValue,
    watch,
    control,
  } = useFormContext<CompleteForm>()

  const department = useWatch({ control, name: "department" })
  const primarySkills = watch("primarySkills") || []
  const remoteWorkPreference = watch("remoteWorkPreference") || 0

  const availableSkills = department ? skillsByDepartment[department as keyof typeof skillsByDepartment] : []

  const handleSkillChange = (skill: string, checked: boolean) => {
    const currentSkills = primarySkills || []
    if (checked) {
      setValue("primarySkills", [...currentSkills, skill])
    } else {
      setValue(
        "primarySkills",
        currentSkills.filter((s) => s !== skill),
      )
    }
  }

  const handleNext = async () => {
    const fieldsToValidate = ["primarySkills", "workingHoursStart", "workingHoursEnd", "remoteWorkPreference"]
    if (remoteWorkPreference > 50) {
      fieldsToValidate.push("managerApproved")
    }

    const isValid = await trigger(fieldsToValidate as any)
    if (isValid) {
      onNext()
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Skills & Preferences</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label>Primary Skills (select at least 3) *</Label>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {availableSkills.map((skill) => (
              <div key={skill} className="flex items-center space-x-2">
                <Checkbox
                  id={skill}
                  checked={primarySkills.includes(skill)}
                  onCheckedChange={(checked) => handleSkillChange(skill, checked as boolean)}
                />
                <Label htmlFor={skill} className="text-sm">
                  {skill}
                </Label>
              </div>
            ))}
          </div>
          {errors.primarySkills && <p className="text-sm text-red-500 mt-1">{errors.primarySkills.message}</p>}
        </div>

        {primarySkills.length > 0 && (
          <div>
            <Label>Experience for Each Skill (years)</Label>
            <div className="space-y-2 mt-2">
              {primarySkills.map((skill) => (
                <div key={skill} className="flex items-center space-x-2">
                  <Label className="w-32 text-sm">{skill}:</Label>
                  <Input
                    type="number"
                    min="0"
                    max="20"
                    className="w-20"
                    {...register(`skillExperience.${skill}`, { valueAsNumber: true })}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="workingHoursStart">Working Hours Start *</Label>
            <Input id="workingHoursStart" type="time" {...register("workingHoursStart")} />
            {errors.workingHoursStart && (
              <p className="text-sm text-red-500 mt-1">{errors.workingHoursStart.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="workingHoursEnd">Working Hours End *</Label>
            <Input id="workingHoursEnd" type="time" {...register("workingHoursEnd")} />
            {errors.workingHoursEnd && <p className="text-sm text-red-500 mt-1">{errors.workingHoursEnd.message}</p>}
          </div>
        </div>

        <div>
          <Label>Remote Work Preference: {remoteWorkPreference}%</Label>
          <Slider
            value={[remoteWorkPreference]}
            onValueChange={(value) => setValue("remoteWorkPreference", value[0])}
            max={100}
            step={10}
            className="mt-2"
          />
        </div>

        {remoteWorkPreference > 50 && (
          <div className="flex items-center space-x-2">
            <Checkbox id="managerApproved" {...register("managerApproved")} />
            <Label htmlFor="managerApproved">Manager Approved *</Label>
            {errors.managerApproved && <p className="text-sm text-red-500 mt-1">{errors.managerApproved.message}</p>}
          </div>
        )}

        <div>
          <Label htmlFor="extraNotes">Extra Notes (max 500 characters)</Label>
          <Textarea
            id="extraNotes"
            {...register("extraNotes")}
            placeholder="Any additional information..."
            maxLength={500}
          />
          {errors.extraNotes && <p className="text-sm text-red-500 mt-1">{errors.extraNotes.message}</p>}
        </div>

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
