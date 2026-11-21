import React from "react";
import { View, StyleSheet, TextInput, Platform } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import defaultStyles from "../constants/styles";

function AppTextInput({
  icon,
  containerWidth = "100%",
  style,
  ...otherProps
}) {
  const isMultiline = Boolean(otherProps.multiline);

  return (
    <View
      style={[
        styles.container,
        { width: containerWidth },
        isMultiline && styles.multilineContainer,
        style,
      ]}
    >
      {icon && (
        <View
          style={[styles.iconContainer, isMultiline && styles.multilineIcon]}
        >
          <MaterialCommunityIcons
            name={icon}
            size={22}
            color={defaultStyles.colors.medium}
          />
        </View>
      )}
      <TextInput
        placeholderTextColor={defaultStyles.colors.medium}
        style={[styles.input, isMultiline && styles.multilineInput]}
        textAlignVertical={isMultiline ? "top" : "center"}
        {...otherProps}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: defaultStyles.colors.light,
    borderRadius: 25,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === "ios" ? 14 : 10,
    marginVertical: 10,
  },
  multilineContainer: {
    alignItems: "flex-start",
    paddingVertical: 14,
  },
  iconContainer: {
    width: 26,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  multilineIcon: {
    marginTop: 2,
  },
  input: {
    ...defaultStyles.text,
    flex: 1,
    paddingVertical: 0,
    margin: 0,
  },
  multilineInput: {
    paddingTop: 0,
  },
});

export default AppTextInput;
