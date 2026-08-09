import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react"

type ButtonVariant = "primary" | "secondary" | "ghost"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children?: React.ReactNode;
    icon?: LucideIcon;
    variant?: ButtonVariant;
}

const variantStyle: Record<ButtonVariant, string> = {
    primary: "bg-indigo-500 text-white hover:bg-indigo-800",
    secondary: "bg-blue-400 text-white hover:bg-blue-800",
    ghost: "bg-transparent text-gray-600"
}

const Button = ({children, icon: Icon, variant="primary", ...buttonProps}: ButtonProps) => {

    const variantClass = variantStyle[variant] || variantStyle.primary;

    return (
        <button {...buttonProps}
        className={`rounded-3xl w-full ${variantClass} text-sm
        py-1 px-2.5 flex flex-row justify-center items-center gap-1`}>
            {Icon && <Icon size={18} />}  

            <span>
                {children}
            </span>
        </button>
    )
}

export default Button