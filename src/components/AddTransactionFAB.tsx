import AntDesign from "@expo/vector-icons/AntDesign";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { colors } from "../theme/colors";

type Props = {
  focused: boolean;
};

const AddTransactionFAB = ({ focused }: Props) => {
  const router = useRouter();

  const handlePress = () => {
    if (focused) {
      router.push("/");
    } else {
      router.push("/(tabs)/new-transaction");
    }
  };

  return (
    <Pressable onPress={handlePress}>
      <View style={styles.container}>
        <AntDesign
          name={`${focused ? "close-circle" : "plus-circle"}`}
          color={`${focused ? "tomato" : colors.primary}`}
          size={60}
        />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 80,
    height: 80,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 60,
  },
});

export default AddTransactionFAB;
