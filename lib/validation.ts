import { z } from "zod"

const phoneRegex = /^\+\d{1,3}-\d{3}-\d{3}-\d{4}$/

export const personalInfoSchema = z.object({
  fullName: z
    .string()
    .min(1, "Full name is required")
    .refine((name) => name.trim().split(" ").length >= 2, "Must have at least 2 words"),
  email: z.string().email("Invalid email address"),
  phoneNumber: z.string().regex(phoneRegex, "Phone must be in format +1-123-456-7890"),
  dateOfBirth: z
    .string()
    .min(1, "Date of birth is required")
    .refine((date) => {
      const birthDate = new Date(date)
      const today = new Date()
      const age = today.getFullYear() - birthDate.getFullYear()
      return age >= 18
    }, "Must be at least 18 years old"),
  profilePicture: z.any().optional(),
})

export const jobDetailsSchema = z
  .object({
    department: z.enum(["Engineering", "Marketing", "Sales", "HR", "Finance"]),
    positionTitle: z.string().min(3, "Position title must be at least 3 characters"),
    startDate: z
      .string()
      .min(1, "Start date is required")
      .refine((date) => {
        const startDate = new Date(date)
        const today = new Date()
        const maxDate = new Date()
        maxDate.setDate(today.getDate() + 90)
        return startDate >= today && startDate <= maxDate
      }, "Start date must be between today and 90 days from now"),
    jobType: z.enum(["Full-time", "Part-time", "Contract"]),
    salaryExpectation: z.number().min(1, "Salary expectation is required"),
    manager: z.string().min(1, "Manager selection is required"),
  })
  .refine(
    (data) => {
      const startDate = new Date(data.startDate)
      const day = startDate.getDay()
      const department = data.department

      if ((department === "HR" || department === "Finance") && (day === 5 || day === 6)) {
        return false
      }
      return true
    },
    {
      message: "HR and Finance cannot start on weekends",
      path: ["startDate"],
    },
  )

export const skillsSchema = z.object({
  primarySkills: z.array(z.string()).min(3, "Must select at least 3 skills"),
  skillExperience: z.record(z.number().min(0).max(20)),
  workingHoursStart: z.string().min(1, "Start time is required"),
  workingHoursEnd: z.string().min(1, "End time is required"),
  remoteWorkPreference: z.number().min(0).max(100),
  managerApproved: z.boolean().optional(),
  extraNotes: z.string().max(500, "Notes cannot exceed 500 characters").optional(),
})

export const emergencyContactSchema = z.object({
  contactName: z.string().min(1, "Contact name is required"),
  relationship: z.enum(["Parent", "Sibling", "Spouse", "Friend", "Other"]),
  phoneNumber: z.string().regex(phoneRegex, "Phone must be in format +1-123-456-7890"),
  guardianName: z.string().optional(),
  guardianPhone: z.string().optional(),
})

export const reviewSchema = z.object({
  confirmInformation: z.boolean().refine((val) => val === true, "You must confirm the information is correct"),
})

export const completeFormSchema = personalInfoSchema
  .and(jobDetailsSchema)
  .and(skillsSchema)
  .and(emergencyContactSchema)
  .and(reviewSchema)

export type PersonalInfo = z.infer<typeof personalInfoSchema>
export type JobDetails = z.infer<typeof jobDetailsSchema>
export type Skills = z.infer<typeof skillsSchema>
export type EmergencyContact = z.infer<typeof emergencyContactSchema>
export type Review = z.infer<typeof reviewSchema>
export type CompleteForm = z.infer<typeof completeFormSchema>
