import { useMutation } from "@tanstack/react-query";
import { loginUser, registerUser } from "./api";
import { useAuthStore } from "./store";

export const useLogin = () => {
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      setAuth(data);
      },
    onError: (error) => {
      console.error("Login failed:", error);
    }
  });
};

export const useRegister = () => {
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: registerUser,
    onSuccess: (data) => {
      setAuth(data);
      },
    onError: (error) => {
      console.error("Registration failed:", error);
    }
  });
};
