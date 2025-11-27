import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";

type Props = {
  title: string;
};

const Heading = ({ title }: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.headingBackground}>
        <Text style={styles.heading}>{title}</Text>
      </View>
    </View>
  );
};

export default Heading;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  headingBackground: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary,
    width: 600,
    height: 600,
    borderRadius: 9999,
    top: -250,
  },
  heading: {
    textTransform: "uppercase",
    letterSpacing: 2,
    top: 50,
    fontSize: 20,
    color: colors.background,
  },
});
