import { colors } from "@/src/theme/colors";
import { Controller, useFormContext } from "react-hook-form";
import { StyleSheet, Text, TextInput } from "react-native";

type InputProps = {
  name: "title" | "amount" | "category";
  placeholder: string;
};

const Input = ({ name, placeholder }: InputProps) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  const validation =
    name === "amount"
      ? {
          value: /^\d+([.,]\d{1,2})?$/,
          message: "Wpisz liczbę z maks. 2 miejscami po przecinku",
        }
      : undefined;
  return (
    <>
      <Controller
        control={control}
        rules={{
          required: "To pole jest wymagane",
          pattern: validation,
        }}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            keyboardType={name === "amount" ? "numeric" : "default"}
            style={styles.input}
            placeholder={placeholder}
            onChangeText={onChange}
            value={value}
            onBlur={onBlur}
          />
        )}
      />
      {errors[name]?.message && (
        <Text style={styles.text}>{`${errors[name].message}`}</Text>
      )}
    </>
  );
};
const styles = StyleSheet.create({
  input: {
    borderColor: colors.primary,
    padding: 20,
    marginTop: 2,
    marginBottom: 2,
    height: 16,
    borderRadius: 10,
    textAlign: "center",
    borderWidth: 1,
    color: "black",
  },
  text: {
    color: colors.error,
    fontSize: 8,
  },
});
export default Input;
