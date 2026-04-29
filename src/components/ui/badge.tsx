import * as React from "react"
import { cn } from "@/src/lib/utils"

export interface BadgeProps extends React.ComponentProps<"div"> {
  variant?: "default" | "secondary" | "outline"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-2",
        {
          "border-transparent bg-zinc-950 text-zinc-50 hover:bg-zinc-900": variant === "default",
          "border-transparent bg-zinc-100 text-zinc-900 hover:bg-zinc-200": variant === "secondary",
          "text-zinc-950 border-zinc-200": variant === "outline",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
