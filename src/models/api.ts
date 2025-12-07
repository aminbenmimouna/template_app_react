interface ApiResponse<T> {
  data: T;
  message: string;
  status?: number;
  success?: boolean;
}
export type { ApiResponse };

//const response: ApiResponse<User> = await fetchUser()
