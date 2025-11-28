import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

// Función de utilidad para combinar clases de Tailwind condicionalmente
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
