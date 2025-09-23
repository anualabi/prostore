import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format number with decimal places
export function formatNumber(num: number, decimalPlaces: number = 2): string {
  return num.toFixed(decimalPlaces);
}
