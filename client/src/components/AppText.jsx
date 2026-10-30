import React from "react";
import { Text, StyleSheet, Platform } from "react-native";
import defaultStyles from "../constants/styles";

function AppText({ children, style, ...otherProps }) {
  return (
    <Text {...otherProps} style={[defaultStyles.text, style]}>
      {children}
    </Text>
  );
}

export default AppText;
