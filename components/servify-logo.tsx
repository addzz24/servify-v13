import { Home, Wrench } from "lucide-react"

interface ServifyLogoProps {
  className?: string
  variant?: "full" | "icon" | "text"
  size?: "sm" | "md" | "lg" | "xl"
}

export function ServifyLogo({ className = "", variant = "full", size = "md" }: ServifyLogoProps) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
    xl: "h-16 w-16",
  }

  const textSizeClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
    xl: "text-3xl",
  }

  if (variant === "text") {
    return (
      <div className={`flex flex-col ${className}`}>
        <span className={`font-bold text-teal-600 leading-tight ${textSizeClasses[size]}`}>SERVIFY</span>
        <span
          className={`text-gray-600 font-medium leading-tight ${size === "sm" ? "text-sm" : size === "md" ? "text-base" : size === "lg" ? "text-lg" : "text-xl"}`}
        >
          HOME SERVICES
        </span>
      </div>
    )
  }

  if (variant === "icon") {
    return (
      <div className={`relative ${sizeClasses[size]} ${className}`}>
        <Home className="w-full h-full text-teal-600" />
        <Wrench className="absolute -top-1 -right-1 w-4 h-4 text-coral" />
      </div>
    )
  }

  return (
    <div className={`flex items-center space-x-4 ${className}`}>
      <div className={`relative ${sizeClasses[size]} flex-shrink-0`}>
        <Home className="w-full h-full text-teal-600" />
        <Wrench className="absolute -top-1 -right-1 w-4 h-4 text-coral" />
      </div>

      <div className="flex flex-col">
        <span className={`font-bold text-teal-600 leading-tight ${textSizeClasses[size]}`}>SERVIFY</span>
        <span
          className={`text-gray-600 font-medium leading-tight ${size === "sm" ? "text-xs" : size === "md" ? "text-sm" : size === "lg" ? "text-base" : "text-lg"}`}
        >
          HOME SERVICES
        </span>
      </div>
    </div>
  )
}
