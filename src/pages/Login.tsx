import { authApi } from "../apis/services/auth.api";

const Login = () => {
  const emailInput: string = "";
  const passwordInput: string = "";

  const handleLogin = async () => {
    const response = await authApi.login({
      email: emailInput,
      password: passwordInput,
    });
    localStorage.setItem("token", response.data.data.token);
  };
  return (
    <div>
      <h1>Welcome to the Login Page</h1>
    </div>
  );
};
export default Login;
