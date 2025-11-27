import { useTransactionsContext } from "@/src/context/useTransactionsContext";
import { colors } from "@/src/theme/colors";
import { FormType } from "@/src/types";
import { useRouter } from "expo-router";
import { FormProvider, useForm } from "react-hook-form";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { CustomCheckBox } from "./CustomCheckBox";
import Input from "./Input";
import { Select } from "./Select";

const Form = () => {
  const methods = useForm<FormType>({
    defaultValues: {
      amount: "",
      category: {
        title: "Inne",
        icon: "dots-horizontal",
      },
      isExpense: true,
      title: "",
    },
  });
  const { addTransaction } = useTransactionsContext();
  const router = useRouter();
  const handlePress = (data: FormType) => {
    addTransaction(data);
    router.push("/(tabs)");
  };

  return (
    <FormProvider {...methods}>
      <View style={styles.container}>
        <View style={styles.checkBoxContainer}>
          <CustomCheckBox text="Wydatek" name="isExpense" valueOnPress={true} />
          <CustomCheckBox
            text="Przychód"
            name="isExpense"
            valueOnPress={false}
          />
        </View>
        <View>
          <Input name="title" placeholder="Nazwa transakcji" />
          <Input name="amount" placeholder="Kwota transakcji" />
        </View>
        <View>
          <Select name="category" />
        </View>
        <TouchableOpacity
          style={styles.addButton}
          onPress={methods.handleSubmit(handlePress)}
        >
          <Text style={styles.addButtonText}>Dodaj</Text>
        </TouchableOpacity>
      </View>
    </FormProvider>
  );
};
const styles = StyleSheet.create({
  container: {
    justifyContent: "space-around",
    height: "100%",
  },
  checkBoxContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  addButton: {
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    height: 32,
    borderRadius: 20,
    marginTop: 2,
    marginBottom: 2,
  },
  addButtonText: {
    color: "white",
  },
});
export default Form;
