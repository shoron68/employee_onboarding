"use client"

import { useFormContext, useWatch } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import type { CompleteForm } from "@/lib/validation"
import { mockManagers, departments, jobTypes } from "@/lib/mock-data"

interface JobDetailsStepProps {
  onNext: () => void
  onPrev: () => void
}

export function JobDetailsStep({ onNext, onPrev }: JobDetailsStepProps) {
  const {
    register,
    formState: { errors },
    trigger,
    setValue,
    control,
  } = useFormContext<CompleteForm>()

  const department = useWatch({ control, name: "department" })
  const jobType = useWatch({ control, name: "jobType" })

  const filteredManagers = mockManagers.filter((manager) => manager.department === department)

  const handleNext = async () => {
    const isValid = await trigger([
      "department",
      "positionTitle",
      "startDate",
      "jobType",
      "salaryExpectation",
      "manager",
    ])
    if (isValid) {
      onNext()
    }
  }

  const getSalaryLabel = () => {
    if (jobType === "Contract") return "Hourly Rate ($50 - $150) *"
    return "Annual Salary ($30,000 - $200,000) *"
  }

  const getSalaryPlaceholder = () => {
    if (jobType === "Contract") return "Enter hourly rate"
    return "Enter annual salary"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Job Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="department">Department *</Label>
          <Select onValueChange={(value) => setValue("department", value as any)}>
            <SelectTrigger>
              <SelectValue placeholder="Select department" />
            </SelectTrigger>
            <SelectContent>
              {departments.map((dept) => (
                <SelectItem key={dept} value={dept}>
                  {dept}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.department && <p className="text-sm text-red-500 mt-1">{errors.department.message}</p>}
        </div>

        <div>
          <Label htmlFor="positionTitle">Position Title *</Label>
          <Input id="positionTitle" {...register("positionTitle")} placeholder="Enter position title" />
          {errors.positionTitle && <p className="text-sm text-red-500 mt-1">{errors.positionTitle.message}</p>}
        </div>

        <div>
          <Label htmlFor="startDate">Start Date *</Label>
          <Input id="startDate" type="date" {...register("startDate")} />
          {errors.startDate && <p className="text-sm text-red-500 mt-1">{errors.startDate.message}</p>}
        </div>

        <div>
          <Label>Job Type *</Label>
          <RadioGroup onValueChange={(value) => setValue("jobType", value as any)}>
            {jobTypes.map((type) => (
              <div key={type} className="flex items-center space-x-2">
                <RadioGroupItem value={type} id={type} />
                <Label htmlFor={type}>{type}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.jobType && <p className="text-sm text-red-500 mt-1">{errors.jobType.message}</p>}
        </div>

        <div>
          <Label htmlFor="salaryExpectation">{getSalaryLabel()}</Label>
          <Input
            id="salaryExpectation"
            type="number"
            {...register("salaryExpectation", { valueAsNumber: true })}
            placeholder={getSalaryPlaceholder()}
          />
          {errors.salaryExpectation && <p className="text-sm text-red-500 mt-1">{errors.salaryExpectation.message}</p>}
        </div>

        {department && (
          <div>
            <Label htmlFor="manager">Manager *</Label>
            <Select onValueChange={(value) => setValue("manager", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select manager" />
              </SelectTrigger>
              <SelectContent>
                {filteredManagers.map((manager) => (
                  <SelectItem key={manager.id} value={manager.id}>
                    {manager.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.manager && <p className="text-sm text-red-500 mt-1">{errors.manager.message}</p>}
          </div>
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
