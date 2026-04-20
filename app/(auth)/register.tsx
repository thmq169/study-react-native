import ThemedButton from "@/components/buttons/pressable";
import Spacer from "@/components/spacer/Spacer";
import ThemedText from "@/components/theme/ThemedText";
import ThemedTextInput from "@/components/theme/ThemedTextInput";
import ThemedView from "@/components/theme/ThemedView";
import { Colors } from "@/constants/color";
import { useUser } from "@/contexts/user-provider";
import { Link } from "expo-router";
import React, { useState } from "react";
import { Keyboard, StyleSheet, Text, TouchableWithoutFeedback } from "react-native";

const Register = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const { register } = useUser();

  const handleRegister = async () => {
    setError(null)
    try {
      await register({ email, password });
    } catch (error: any) {
      setError(error?.message as string);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemedView style={styles.container}>
        <ThemedText style={styles.heading}>Register Page</ThemedText>
        <Spacer height={50} />

        <ThemedTextInput
          style={{
            width: "80%",
          }}
          placeholder="Email"
          keyboardType="email-address"
          onChangeText={setEmail}
          value={email}
        />
        <Spacer height={20} />
        <ThemedTextInput
          style={{
            width: "80%",
          }}
          placeholder="Password"
          onChangeText={setPassword}
          value={password}
          secureTextEntry
        />

        {error && <Text style={styles.error}>{error}</Text>}

        <ThemedButton onPress={handleRegister}>
          <ThemedText title={true} style={{ color: "#f2f2f2" }}>
            Register
          </ThemedText>
        </ThemedButton>

        <Spacer height={50} />
        <Link href="/login">
          <ThemedText>Go to login page</ThemedText>
        </Link>
      </ThemedView>
    </TouchableWithoutFeedback>
  );
};

export default Register;

const styles = StyleSheet.create({
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  heading: {
    fontSize: 24,
    fontWeight: 600,
  },
  error: {
      padding: 16,
      backgroundColor: "#f5c1c8",
      color: Colors.warning,
      borderColor: Colors.warning,
      borderStyle: "solid",
      borderWidth: 1,
      borderRadius: 8,
      margin: 20,
      width: "80%",
      fontWeight: "600"
    },
});
