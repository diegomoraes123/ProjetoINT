import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combina classes Tailwind de forma segura (evita conflitos).
 * Usa clsx para condicionais e twMerge para resolver duplicatas.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
