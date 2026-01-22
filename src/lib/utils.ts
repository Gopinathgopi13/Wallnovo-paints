import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}
export const START_YEAR = 2022;
export const currentYear = new Date().getFullYear();
export const yearsOfExperience = currentYear - START_YEAR;
