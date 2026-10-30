import { Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";

import colors from "../constants/colors";

//FIXME: Check out the backgroundColor parameter.
// Change it to color(./config/colors) and fix the related bugs
function AppButton({
  title,
  backgroundColor = "primary",
  outline = false,
  style,
  textStyle,
  onPress,
}) {
  const bg = outline
    ? "transparent"
    : colors[backgroundColor] || backgroundColor;
  const border = outline
    ? colors[backgroundColor] || backgroundColor
    : "transparent";
  const textColor = outline
    ? colors[backgroundColor] || backgroundColor
    : colors.white;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: bg },
        outline && { borderWidth: 2, borderColor: border },
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.text, { color: textColor }, textStyle]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
    width: "100%",
    marginVertical: 10,
  },
  text: {
    color: colors.white,
    fontSize: 18,
    textTransform: "uppercase",
    fontWeight: "bold",
  },
});

export default AppButton;
