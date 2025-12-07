import client from "../client"
import { ENDPOINTS } from "../endpoints"
import type { ApiResponse } from "../../models/api"

interface LoginPayload {
  email: string
  password: string
}

interface LoginResponse {
  token: string
  user: { id: string; name: string; email: string }
}

export const authApi = {
  login: (data: LoginPayload) =>
    client.post<ApiResponse<LoginResponse>>(ENDPOINTS.AUTH.LOGIN, data),

  logout: () =>
    client.post(ENDPOINTS.AUTH.LOGOUT),

  register: (data: LoginPayload & { name: string }) =>
    client.post<ApiResponse<LoginResponse>>(ENDPOINTS.AUTH.REGISTER, data),
}