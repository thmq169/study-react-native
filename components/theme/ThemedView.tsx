import { Colors } from "@/constants/color";
import React from "react";
import { ViewProps, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ThemedView = ({ style, ...props }: ViewProps) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme || "light"] ?? Colors.light;
  return (
    <SafeAreaView
      style={[{ backgroundColor: theme.background }, style]}
      {...props}
    />
  );
};

export default ThemedView;
