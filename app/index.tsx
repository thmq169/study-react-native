import Spacer from "@/components/spacer/Spacer";
import ThemedText from "@/components/theme/ThemedText";
import ThemedView from "@/components/theme/ThemedView";
import { Link } from "expo-router";
import { Image, StyleSheet, View } from "react-native";

export default function Index() {
  return (
    <ThemedView style={styles.container}>
      <Image style={styles.img} source={require("@/assets/images/icon.png")} />
      <ThemedText>Edit app/index.tsx to edit this.</ThemedText>

      <View style={styles.cardContent}>
        <Spacer height={24} />
        <ThemedText>Card content</ThemedText>
        <Spacer height={24} />
      </View>

      <Link href="/profile" style={styles.link}>
        <ThemedText>Go to profile page</ThemedText>
      </Link>
      <Link href="/login" style={styles.link}>
        <ThemedText>Go to login page</ThemedText>
      </Link>
      <Link href="/register" style={styles.link}>
        <ThemedText>Go to register page</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    // justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  cardContent: {
    display: "flex",
    justifyContent: "center",
    alignContent: "center",
    borderRadius: 10,
    paddingHorizontal: 24,
    boxShadow: "2px 1px 10px rgba(0,0,0,0.1)",
  },
  img: {
    width: 180,
    height: 180,
    objectFit: "contain",
    paddingVertical: 40,
  },
  link: {
    textDecorationStyle: "solid",
    textDecorationColor: "black",
    textDecorationLine: "underline",
    paddingVertical: 10,
  },
});
