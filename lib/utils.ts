import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * `cn` — merge conditional class names and resolve Tailwind conflicts.
 *
 * A tiny shadcn-style helper: `clsx` handles the conditional logic,
 * `tailwind-merge` ensures later utilities win over earlier ones
 * (so `cn("px-2", "px-4")` → `"px-4"`).
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
