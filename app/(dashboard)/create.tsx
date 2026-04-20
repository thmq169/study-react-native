import ThemedButton from "@/components/buttons/pressable";
import Spacer from "@/components/spacer/Spacer";
import ThemedText from "@/components/theme/ThemedText";
import ThemedTextInput from "@/components/theme/ThemedTextInput";
import ThemedView from "@/components/theme/ThemedView";
import { useBook } from "@/contexts/book-provider";
import { router } from "expo-router";
import React, { useState } from "react";
import { Keyboard, StyleSheet, TouchableWithoutFeedback } from "react-native";

const Create = () => {
  const [title, setTitle] = useState<string>("");
  const [author, setAuthor] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const { createBook } = useBook();

  const handleCreate = async () => {
    setLoading(true);
    if (!title.trim() || !description.trim() || !author.trim()) return;
    try {
      await createBook({ title, author, description });
      setTitle("");
      setAuthor("");
      setDescription("");
      router.replace("/books");
    } catch (error: any) {
      console.error(error?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemedView style={styles.container}>
        <ThemedText title={true} style={styles.heading}>
          Add a new book
        </ThemedText>
        <Spacer />
        <ThemedTextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="Enter book title"
        />
        <Spacer />
        <ThemedTextInput
          style={styles.input}
          value={author}
          onChangeText={setAuthor}
          placeholder="Enter book author"
        />
        <Spacer />
        <ThemedTextInput
          style={styles.multiline}
          value={description}
          onChangeText={setDescription}
          multiline={true}
          placeholder="Enter book description"
        />
        <Spacer />
        <ThemedButton onPress={handleCreate} disabled={loading}>
          <ThemedText>{loading ? "Saving..." : "Create book"}</ThemedText>
        </ThemedButton>
      </ThemedView>
    </TouchableWithoutFeedback>
  );
};

export default Create;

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
  input: {
    padding: 20,
    borderRadius: 6,
    alignSelf: "stretch",
    marginHorizontal: 40,
  },
  multiline: {
    padding: 20,
    borderRadius: 6,
    minHeight: 100,
    alignSelf: "stretch",
    marginHorizontal: 40,
  },
});
