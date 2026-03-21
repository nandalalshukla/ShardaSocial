import { View, Button, Alert } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import FormInput from "@/components/form/FormInput";
import { loginSchema, loginFormData } from "@/features/auth/schemas";
import { useLogin } from "@/features/auth/hooks";

export default function LoginScreen() {
  const { control, handleSubmit } = useForm<loginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const login = useLogin();

  const onSubmit = (data: loginFormData) => {
    login.mutate(data, {
      onError: (err: any) => {
        Alert.alert("Error", err.message);
      },
    });
  };

  return (
    <View style={{ padding: 20 }}>
      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <FormInput
            label="Email"
            value={field.value}
            onChangeText={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <FormInput
            label="Password"
            value={field.value}
            onChangeText={field.onChange}
            secureTextEntry
            error={fieldState.error?.message}
          />
        )}
      />

      <Button
        title={login.isPending ? "Loading..." : "Login"}
        onPress={handleSubmit(onSubmit)}
      />
    </View>
  );
}
