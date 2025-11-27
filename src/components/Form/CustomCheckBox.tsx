import { colors } from "@/src/theme/colors";
import { Controller, useFormContext } from "react-hook-form";
import { StyleSheet, Text, View } from "react-native";
import BouncyCheckbox from "react-native-bouncy-checkbox";

type CheckBoxProps = {
  name: "title" | "amount" | "isExpense" | "category";
  text: string;
  valueOnPress: boolean;
};

const CustomCheckBox = ({ name, text, valueOnPress }: CheckBoxProps) => {
  const { control } = useFormContext();
  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, onBlur, value } }) => (
        <View style={styles.container}>
          <BouncyCheckbox
            size={25}
            fillColor={colors.primary}
            onPress={() => onChange(valueOnPress)}
            onBlur={onBlur}
            isChecked={value === valueOnPress}
          />
          <Text>{text}</Text>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
});

export { CustomCheckBox };
