import { View, Text, TextInput } from "react-native";

type Props = {
  label: string;
  error?: string;
} & React.ComponentProps<typeof TextInput>;

export default function FormInput({ label, error, ...props }: Props) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text>{label}</Text>

      <TextInput
        style={{
          borderWidth: 1,
          borderRadius: 12,
          padding: 12,
        }}
        {...props}
      />

      {error && <Text style={{ color: "red" }}>{error}</Text>}
    </View>
  );
}
