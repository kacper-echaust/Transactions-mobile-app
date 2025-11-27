import { emojisWithIconsExpenses, emojisWithIconsIncome } from "@/src/data";
import { colors } from "@/src/theme/colors";
import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";
import { Controller, useFormContext } from "react-hook-form";
import { StyleSheet, Text, View } from "react-native";
import SelectDropdown from "react-native-select-dropdown";

type SelectProps = {
  name: "title" | "amount" | "category";
};

const Select = ({ name }: SelectProps) => {
  const { watch, control } = useFormContext();
  const incomeOrExpense = watch("isExpense");
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur } }) => (
        <SelectDropdown
          onChangeSearchInputText={onChange}
          onBlur={onBlur}
          data={
            incomeOrExpense ? emojisWithIconsExpenses : emojisWithIconsIncome
          }
          onSelect={(selectedItem, index) => {
            console.log(selectedItem, index);
            onChange(selectedItem);
          }}
          renderButton={(selectedItem, isOpened) => {
            return (
              <View className="border-primaryGreen my-2 h-16 rounded-xl border-2 flex-row items-center">
                {selectedItem && <AntDesign name={selectedItem.icon} />}
                <Text style={styles.dropdownButtonTxtStyle}>
                  {(selectedItem && selectedItem.title) || "Wybierz kategorię"}
                </Text>
                <Entypo name={isOpened ? "chevron-up" : "chevron-down"} />
              </View>
            );
          }}
          renderItem={(item, index, isSelected) => {
            return (
              <View
                style={{
                  ...styles.dropdownItemStyle,
                  ...(isSelected && { backgroundColor: "#D2D9DF" }),
                }}
              >
                <AntDesign name={item.icon} />
                <Text style={styles.dropdownItemTxtStyle}>{item.title}</Text>
              </View>
            );
          }}
          showsVerticalScrollIndicator={false}
          dropdownStyle={styles.dropdownMenuStyle}
        />
      )}
    />
  );
};
const styles = StyleSheet.create({
  dropdownButtonStyle: {
    width: 200,
    height: 50,
    backgroundColor: colors.primary,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  dropdownButtonTxtStyle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "500",
    color: "#151E26",
    textAlign: "center",
  },
  dropdownButtonArrowStyle: {
    fontSize: 28,
  },
  dropdownButtonIconStyle: {
    fontSize: 28,
    marginRight: 8,
    marginLeft: 8,
  },
  dropdownMenuStyle: {
    backgroundColor: colors.primary,
    borderRadius: 8,
  },
  dropdownItemStyle: {
    width: "100%",
    flexDirection: "row",
    paddingHorizontal: 12,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 8,
  },
  dropdownItemTxtStyle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "500",
    color: "#151E26",
  },
  dropdownItemIconStyle: {
    fontSize: 28,
    marginRight: 8,
  },
});

export { Select };
