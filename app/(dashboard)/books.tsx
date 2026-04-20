import ThemedButton from "@/components/buttons/pressable";
import Spacer from "@/components/spacer/Spacer";
import ThemedCard from "@/components/theme/ThemedCard";
import ThemedText from "@/components/theme/ThemedText";
import ThemedView from "@/components/theme/ThemedView";
import { Colors } from "@/constants/color";
import { useBook } from "@/contexts/book-provider";
import { router } from "expo-router";
import React from "react";
import { FlatList, Pressable, StyleSheet } from "react-native";

const Books = () => {
  const { books, deteBook } = useBook();

  const handledeleteBook = async (id: string) => {
      try {
        await deteBook({id: id});
      } catch (error: any) {
        console.error(error?.message);
      }
    };

  return (
    <ThemedView style={styles.container}>
      <ThemedText title={true} style={styles.heading}>
        Books page
      </ThemedText>
      <Spacer />
      <FlatList
        data={books}
        keyExtractor={(item) => item?.$id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => {
              router.push({
                pathname: "/books/[id]",
                params: { id: item?.$id },
              });
            }}
          >
            <ThemedCard style={styles.card}>
              <ThemedView style={{
                padding: 20
              }}>
                <ThemedText style={styles.title}>{item.title}</ThemedText>
                <ThemedText>Create by {item.author}</ThemedText>
              </ThemedView>
              <ThemedButton style={styles.deleteButton} onPress={() => handledeleteBook(item?.$id)}>
                <ThemedText>Delete book</ThemedText>
              </ThemedButton>
            </ThemedCard>
          </Pressable>
        )}
      />
    </ThemedView>
  );
};

export default Books;

const styles = StyleSheet.create({
  container: {
    display: "flex",
    // justifyContent: "center",
    paddingHorizontal: 20,
    flex: 1,
  },
  heading: {
    fontSize: 24,
    fontWeight: 600,
    textAlign: "center",
  },
  list: {
    // marginTop: 40
  },
  card: {
    // width: "90%",
    marginVertical: 10,
    borderLeftColor: Colors.primary,
    borderLeftWidth: 4,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  title: {
    fontSize: 24,
    fontWeight: 600,
    marginBottom: 10,
  },
  deleteButton: {
    backgroundColor: Colors.warning,
    height: "auto",
    maxHeight: 50
  },
});
