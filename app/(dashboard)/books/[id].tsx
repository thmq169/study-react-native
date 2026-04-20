import ThemedButton from "@/components/buttons/pressable";
import Spacer from "@/components/spacer/Spacer";
import ThemedCard from "@/components/theme/ThemedCard";
import ThemedLoader from "@/components/theme/ThemedLoader";
import ThemedText from "@/components/theme/ThemedText";
import ThemedView from "@/components/theme/ThemedView";
import { Colors } from "@/constants/color";
import { useBook } from "@/contexts/book-provider";
import { BookType } from "@/types/books-type";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet } from "react-native";

const BookDetail = () => {
  const [book, setBook] = useState<BookType | null>(null);
  const { id } = useLocalSearchParams();
  const { getBookById, deteBook } = useBook();

  const handledeleteBook = async (id: string) => {
    try {
      await deteBook({id: id});
      setBook(null);
      router.replace("/books");
    } catch (error: any) {
      console.error(error?.message);
    }
  };

  useEffect(() => {
    const fetchBook = async () => {
      const book = await getBookById({ id: id as string });
      setBook(book);
    };

    fetchBook();

    return () => {
      setBook(null);
    };
  }, [id]);

  if (!book) {
    return <ThemedLoader />;
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedCard style={styles.card}>
        <ThemedText style={styles.title}>{book?.title}</ThemedText>
        <ThemedText>Create by {book?.author}</ThemedText>
        <Spacer />
        <ThemedText title={true}>Book description:</ThemedText>
        <Spacer height={10} />
        <ThemedText>{book?.description}</ThemedText>
        <Spacer />
        <ThemedButton style={styles.deleteButton} onPress={() => handledeleteBook(book?.$id)}>
          <ThemedText>Delete book</ThemedText>
        </ThemedButton>
      </ThemedCard>
    </ThemedView>
  );
};

export default BookDetail;

const styles = StyleSheet.create({
  container: {
    // display: "flex",
    // justifyContent: "center",
    // alignItems: "center",
    paddingHorizontal: 10,
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 600,
  },
  card: {
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButton: {
    backgroundColor: Colors.warning,
  },
});
