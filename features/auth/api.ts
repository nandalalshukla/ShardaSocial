import { loginFormData, registerFormData } from "./schemas";
export const loginUser = async (data: loginFormData) => {
  await new Promise((res) => setTimeout(res, 1000));

  if (data.email === "test@test.com") {
    return {
      token: "fake-token",
      user: { email: data.email },
    };
  }

  throw new Error("Invalid credentials");
};

export const registerUser = async (data: registerFormData) => {
  await new Promise((res) => setTimeout(res, 1000));

  return {
    token: "fake-token",
    user: { email: data.email, name: data.name },
  };
};
