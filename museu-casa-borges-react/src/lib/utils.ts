import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const KNOWN_SUBPATH = "/museucasaborges"

/**
 * Prefixes root-relative paths with the deployment basePath when running under
 * /museucasaborges (e.g. UNEMAT reverse proxy), leaving local root paths untouched.
 */
export function withBasePath(path: string): string {
  if (!path || !path.startsWith("/") || path.startsWith("//")) {
    return path
  }
  if (path === KNOWN_SUBPATH || path.startsWith(`${KNOWN_SUBPATH}/`)) {
    return path
  }
  const envBase = process.env.NEXT_PUBLIC_BASE_PATH ?? ""
  if (envBase) {
    return `${envBase}${path}`
  }
  if (
    typeof window !== "undefined" &&
    (window.location.pathname === KNOWN_SUBPATH ||
      window.location.pathname.startsWith(`${KNOWN_SUBPATH}/`))
  ) {
    return `${KNOWN_SUBPATH}${path}`
  }
  return path
}
