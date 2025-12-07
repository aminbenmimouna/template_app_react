import type { ReactNode } from "react"
import { Navigate, useLocation } from "react-router-dom"

interface Props {
  children: ReactNode
}

function AuthenticatedGuard({ children }: Props) {
  const location = useLocation()
  const token = localStorage.getItem("token")
  
  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  
  return <>{children}</>
}

export default AuthenticatedGuard

// import type { ReactNode } from "react"
// import { Navigate, useLocation } from "react-router-dom"

// interface Props {
//   children: ReactNode
//   isAuthenticated: boolean
// }

// function isTokenExpired(): boolean {
//   const token = localStorage.getItem("token")
//   if (!token) return true

//   try {
//     const payload = JSON.parse(atob(token.split(".")[1]))

//     const currentTime = Math.floor(Date.now() / 1000)
//     return payload.exp < currentTime
//   } catch {
//     return true
//   }
// }

// function AuthenticatedGuard({ isAuthenticated, children }: Props) {
//   const location = useLocation()

//   if (!isAuthenticated || isTokenExpired()) {
//     localStorage.removeItem("token")
//     return <Navigate to="/login" state={{ from: location }} replace />
//   }

//   return <>{children}</>
// }

// export default AuthenticatedGuard
