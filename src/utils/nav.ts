import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function nav(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

