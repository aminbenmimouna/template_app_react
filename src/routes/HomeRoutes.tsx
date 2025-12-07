import { Route, Routes } from "react-router-dom"
import  {  Suspense } from "react"
import { PATH } from "../constants/paths"
import Home from "../pages/Home"
import AuthenticatedGuard from "../guards/AuthenticatedGuard"
import Loading from "../components/Loading/Loading"



export default function HomeRoutes() {
  return (
    <Routes>
      <Route 
        path={PATH.HOME} 
        element={
          <AuthenticatedGuard >
            <Suspense fallback={<Loading />}>
              <Home />
            </Suspense>
          </AuthenticatedGuard>
        } 
      />
    </Routes>
  )
}