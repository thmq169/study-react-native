import { client, databases } from "@/lib/appwrite";
import { BookType } from "@/types/books-type";
import React, { createContext, useContext, useEffect, useState } from "react";
import { ID, Permission, Query, Role } from "react-native-appwrite";
import { useUser } from "./user-provider";

const DATABASE_ID = "69c94d530000df78d5e0";
const COLLECTION_ID = "books";

type BookProviderType = {
  books: BookType[];
  getAllBooks: () => Promise<void>;
  getBookById: (params: { id: string }) => Promise<BookType | null>;
  createBook: (book: BookType) => Promise<void>;
  deteBook: (params: { id: string }) => Promise<void>;
};

const BookProviderInitialValue: BookProviderType = {
  books: [],
  getAllBooks: async () => {},
  getBookById: async (params: { id: string }) => null,
  createBook: async (params: BookType) => {},
  deteBook: async (params: { id: string }) => {},
};

const BookContext = createContext<BookProviderType>(BookProviderInitialValue);

export const BookProvider = ({ children }: { children: React.ReactNode }) => {
  const [books, setBooks] = useState<BookType[]>([]);
  const { user } = useUser();

  const getAllBooks = async () => {
    try {
      const response = await databases.listDocuments({
        collectionId: COLLECTION_ID,
        databaseId: DATABASE_ID,
        queries: [Query.equal("userId", user?.$id)],
      });

      setBooks(response?.documents as any);
    } catch (error: any) {
      throw Error(error?.message);
    }
  };

  const getBookById = async ({ id }: { id: string }) => {
    try {
      const response = await databases.getDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTION_ID,
        documentId: id,
      });

      if (response) {
        return response as unknown as BookType;
      }
      return null;
    } catch (error: any) {
      throw Error(error?.message);
    }
  };

  const createBook = async (book: BookType) => {
    try {
      await databases.createDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTION_ID,
        data: {
          ...book,
          userId: user?.$id,
        },
        documentId: ID.unique(),
        permissions: [
          Permission.read(Role.user(user?.$id)),
          Permission.update(Role.user(user?.$id)),
          Permission.delete(Role.user(user?.$id)),
        ],
      });
    } catch (error: any) {
      throw Error(error?.message);
    }
  };

  const deteBook = async ({ id }: { id: string }) => {
    try {
      await databases.deleteDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTION_ID,
        documentId: id
      })
    } catch (error: any) {
      throw Error(error?.message);
    }
  };

  useEffect(() => {
    let unsubcribe: any = null;

    const channel = `databases.${DATABASE_ID}.collections.${COLLECTION_ID}.documents`;
    if (user) {
      getAllBooks();

      unsubcribe = client.subscribe(channel, (response) => {
        const { payload, events } = response;

        if (events[0].includes("create")) {
          setBooks((prevBooks: any) => [...(prevBooks ?? []), payload]);
        }

        if (events[0].includes("delete")) {
          setBooks((prevBooks: any) => prevBooks?.filter((book: BookType) => book?.$id !== (payload as BookType)?.$id));
        }
      });
    } else {
      setBooks([]);
    }

    return () => {
      if (unsubcribe) unsubcribe();
    };
  }, [user]);

  return (
    <BookContext.Provider
      value={{ books, getAllBooks, createBook, getBookById, deteBook }}
    >
      {children}
    </BookContext.Provider>
  );
};

export const useBook = () => {
  const bookContext = useContext(BookContext);

  if (!bookContext) {
    throw new Error("useBook must be used within BookProvider");
  }

  return bookContext;
};
