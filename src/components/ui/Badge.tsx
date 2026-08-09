import type React from "react"

const priorityVariants = {
    high: "bg-red-200 text-red-900",
    medium: "bg-amber-200 text-amber-700",
    low: "bg-emerald-100 text-emerald-700",
    default: ""
}

interface BadgeProps {
    children: React.ReactNode;
    variant?: keyof typeof priorityVariants;
    className?: string;
}

const Badge = ({children, variant = "default", className}: BadgeProps) => {
  return (
    <div className={`flex justify-center items-center w-fit
            rounded-xl py-0.5 px-2.5 font-medium ${priorityVariants[variant]} ${className}`}>
        {children}
    </div>
  )
}

export default Badge