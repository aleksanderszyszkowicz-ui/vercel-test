import Image from "next/image"
import { cn } from "@/lib/utils"

/** Poziomy znak: sygnet M z torami + napis. Wersja "dark" na jasne tło, "light" na ciemne. */
export function Logo({
  variant = "dark",
  className,
}: {
  variant?: "dark" | "light"
  className?: string
}) {
  const isLight = variant === "light"
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <Image
        src={isLight ? "/images/logo-light.png" : "/images/logo-symbol-solid.png"}
        alt=""
        width={isLight ? 596 : 396}
        height={isLight ? 812 : 412}
        className={cn("w-auto", isLight ? "h-24" : "h-10")}
        priority
      />
      {!isLight && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-xl font-extrabold tracking-tight text-ink">
            <span className="text-primary">M</span> RAIL
          </span>
          <span className="mt-1 text-[0.625rem] font-semibold tracking-[0.22em] text-muted-foreground">
            INFRASTRUCTURE
          </span>
        </span>
      )}
      <span className="sr-only">M-Rail Infrastructure</span>
    </span>
  )
}
