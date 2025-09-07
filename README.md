# Employee Onboarding Form

A comprehensive multi-step employee onboarding form built with Next.js, TypeScript, React Hook Form, Zod validation, and shadcn/ui components.

## Features

- **5-Step Form Process**: Personal Info → Job Details → Skills & Preferences → Emergency Contact → Review & Submit
- **Smart Validation**: Dynamic validation rules based on user selections
- **Conditional Fields**: Fields appear/disappear based on previous selections
- **Progress Tracking**: Visual progress indicator with step navigation
- **Form State Management**: Auto-save form state in React state
- **Responsive Design**: Mobile-first responsive design

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety and better developer experience
- **React Hook Form** - Performant form library with minimal re-renders
- **Zod** - Schema validation library
- **shadcn/ui** - Modern UI component library
- **Tailwind CSS** - Utility-first CSS framework

## Getting Started

1. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

2. **Run the development server:**
   \`\`\`bash
   npm run dev
   \`\`\`

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Form Logic & Validation

### Smart Validation Rules

- **Age-based validation**: Users under 21 must provide guardian contact information
- **Department-based filtering**: Manager list and skills are filtered by selected department
- **Job type conditional salary**: Contract workers enter hourly rate, full-time workers enter annual salary
- **Remote work approval**: If remote preference > 50%, manager approval checkbox is required
- **Weekend restrictions**: HR and Finance departments cannot start on weekends (Friday/Saturday)

### Cross-Step Dependencies

- **Manager Selection**: Filtered by department selection from Job Details step
- **Skills Selection**: Available skills depend on department selection
- **Guardian Contact**: Only shown if user is under 21 (calculated from date of birth)
- **Salary Validation**: Range changes based on job type (Full-time: $30k-$200k, Contract: $50-$150/hour)

### Form Navigation

- **Progressive Validation**: Cannot proceed to next step if current step has validation errors
- **Backward Navigation**: Can return to previous steps to make changes
- **Step Completion Tracking**: Visual indicators show completed steps
- **Click Navigation**: Can jump to any previously completed step

## Code Architecture

### Key Components

- **`app/page.tsx`** - Main form container with step management
- **`components/steps/`** - Individual step components for each form section
- **`components/form-progress.tsx`** - Progress indicator and navigation
- **`hooks/use-form-navigation.ts`** - Custom hook for step management
- **`lib/validation.ts`** - Zod schemas for form validation
- **`lib/mock-data.ts`** - Mock data for managers and skills

### Custom Hooks

- **`useFormNavigation`** - Manages current step, completed steps, and navigation logic
- Provides methods for step transitions and completion tracking

### Validation Strategy

- **Step-by-step validation** using Zod schemas
- **Conditional validation** based on form state
- **Real-time validation** with React Hook Form's onChange mode
- **Cross-field validation** for complex business rules

## Assumptions Made

1. **Phone Number Format**: Assumed international format (+1-123-456-7890)
2. **File Upload**: Profile picture upload is simulated (no actual file processing)
3. **Manager Data**: Used mock data for managers and skills by department
4. **Weekend Definition**: Assumed Friday and Saturday as weekends for HR/Finance restriction
5. **Age Calculation**: Used simple year-based calculation for age validation
6. **Local Storage**: Form state is maintained in React state, not persisted to localStorage

## Future Enhancements

- **File Upload Integration**: Implement actual file upload with validation
- **API Integration**: Connect to backend services for data persistence
- **Advanced Analytics**: Track time spent on each field and step
- **Keyboard Navigation**: Enhanced keyboard accessibility
- **Error Boundaries**: Comprehensive error handling and recovery
- **Optimistic UI**: Smooth transitions and loading states
