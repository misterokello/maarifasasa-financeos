import type { ReactNode } from "react"

// Mock RBAC Wrapper
export function ProtectedRoute({ children, requiredRoles = ["admin"] }: { children: ReactNode, requiredRoles?: string[] }) {
  // In a real app, verify user's role fits the required role
  const currentUserRole = "admin" // mocked
  
  if (!requiredRoles.includes(currentUserRole) && currentUserRole !== "admin") {
    return <div className="p-6 text-destructive">Unauthorized to view this section.</div>
  }

  return <>{children}</>
}
