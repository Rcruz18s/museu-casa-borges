import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const KNOWN_SUBPATH = "/museucasaborges"

function ensureApiTrailingSlash(path: string): string {
  const [pathname, query] = path.split("?")
  if (!pathname.startsWith("/api/") && !pathname.startsWith(`${KNOWN_SUBPATH}/api/`)) {
    return path
  }
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`
  return query !== undefined ? `${normalized}?${query}` : normalized
}

/**
 * Prefixes root-relative paths with the deployment basePath when running under
 * /museucasaborges (e.g. UNEMAT reverse proxy), leaving local root paths untouched.
 * Also ensures trailing slash on /api/* calls under basePath to avoid 308 on POST.
 */
export function withBasePath(path: string): string {
  if (!path || !path.startsWith("/") || path.startsWith("//")) {
    return path
  }
  const envBase = process.env.NEXT_PUBLIC_BASE_PATH ?? ""
  const isKnownRuntime =
    typeof window !== "undefined" &&
    (window.location.pathname === KNOWN_SUBPATH ||
      window.location.pathname.startsWith(`${KNOWN_SUBPATH}/`))

  const activeBase =
    envBase || (isKnownRuntime ? KNOWN_SUBPATH : "")

  if (!activeBase) {
    return path
  }

  const withPrefix =
    path === activeBase || path.startsWith(`${activeBase}/`)
      ? path
      : `${activeBase}${path}`

  return ensureApiTrailingSlash(withPrefix)
}
