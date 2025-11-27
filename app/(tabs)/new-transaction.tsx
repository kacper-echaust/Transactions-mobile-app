import Form from "@/src/components/Form/Form";
import Heading from "@/src/components/Heading";
import { colors } from "@/src/theme/colors";
import React from "react";
import { StyleSheet, View } from "react-native";

const NewTransaction = () => {
  return (
    <View style={styles.container}>
      <View>
        <Heading title="Dodaj nową transakcję" />
      </View>
      <View style={styles.formContainer}>
        <Form />
      </View>
    </View>
  );
};

export default NewTransaction;

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  formContainer: {
    width: "80%",
    height: "80%",
    top: 200,
    backgroundColor: colors.background,
    position: "absolute",
    borderRadius: 20,
    padding: 30,
  },
});
