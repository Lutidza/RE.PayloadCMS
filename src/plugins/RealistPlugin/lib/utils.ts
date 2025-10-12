/**
 * @file src/plugins/RealistPlugin/lib/utils.ts
 * @description Каноничная утилита shadcn для склейки классов.
 */
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(...inputs))
}

