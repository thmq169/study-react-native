import { Colors } from "@/constants/color";
import React from "react";
import {
    TextInput,
    TextInputProps,
    useColorScheme
} from "react-native";

const ThemedTextInput = ({ style, ...props }: TextInputProps) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme || "light"] ?? Colors.light;
  return (
    <TextInput
      style={[
        {
          backgroundColor: theme.uiBackground,
          color: theme.text,
          padding: 20,
          borderRadius: 6,
        },
        style,
      ]}
      {...props}
    />
  );
};

export default ThemedTextInput;
