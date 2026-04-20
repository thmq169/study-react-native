import ThemedButton from "@/components/buttons/pressable";
import Spacer from "@/components/spacer/Spacer";
import ThemedText from "@/components/theme/ThemedText";
import ThemedView from "@/components/theme/ThemedView";
import { useUser } from "@/contexts/user-provider";
import React from "react";
import { StyleSheet, Text } from "react-native";

const Profile = () => {
  const { logout, user } = useUser();
  return (
    <ThemedView style={styles.container}>
      <ThemedText title={true} style={styles.heading}>
        {user?.email}
      </ThemedText>
      <Spacer />
      <Text>This is profile page description</Text>

      <ThemedButton onPress={logout}>
        <ThemedText title={true} style={{ color: "#f2f2f2" }}>
          Logout
        </ThemedText>
      </ThemedButton>
    </ThemedView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    display: "flex",
    // justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  heading: {
    fontSize: 24,
    fontWeight: 600,
  },
});
