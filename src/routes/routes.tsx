import { BrowserRouter } from "react-router-dom";
import HomeRoutes from "./HomeRoutes";
import LoginRoutes from "./LoginRoutes";

export default function Routes() {
  return (
    <BrowserRouter>
      <HomeRoutes />
      <LoginRoutes />
    </BrowserRouter>
  )
}