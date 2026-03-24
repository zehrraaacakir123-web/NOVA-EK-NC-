import * as React from "react"
import { cn } from "@/shared/lib/utils"

/**
 * Apple-like Temiz Kart Arayüzü (Headless/Tailwind)
 * Özellikler: Minimal border, soft shadow, dark-mode uyumlu.
 * Her ContentType, Quiz, Lesson, SystemCard bu primitive üzerine inşa edilir.
 */

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "bg-white dark:bg-zinc-900text-zinc-950 dark:text-zinc-50 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/50 shadow-sm transition-all duration-200 hover:shadow-md",
        className
      )}
      {...props}
    />
  )
)
Card.displayName = "Card"

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex flex-col space-y-1.5 p-6", className)}
      {...props}
    />
  )
)
CardHeader.displayName = "CardHeader"

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
  )
)
CardContent.displayName = "CardContent"

export { Card, CardHeader, CardContent }
