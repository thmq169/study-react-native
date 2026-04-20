import { account } from "@/lib/appwrite";
import { UserType } from "@/types/user-type";
import React, { createContext, useContext, useEffect, useState } from "react";
import { ID } from "react-native-appwrite";

type UserProviderType = {
  user: UserType | null;
  login: (params: UserType) => Promise<void>;
  register:(params: UserType) => Promise<void>;
  logout: any;
  authChecked: boolean
};

const UserProviderInitialValue: UserProviderType = {
  user: null,
  login: async (params: UserType) => {},
  register: async (params: UserType) => {},
  logout: () => {},
  authChecked: false
};

const UserContext = createContext<UserProviderType>(UserProviderInitialValue);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [authChecked, setAuthChecked] = useState<boolean>(false);

  const login = async ({ email, password }: UserType) => {
    try {
      await account.createEmailPasswordSession({
        email,
        password,
      });

      setUser(await account.get());
    } catch (error: any) {
      throw Error(error?.message)
    }
  };

  const register = async ({ email, password }: UserType) => {
    try {
      await account.create({
        userId: ID.unique(),
        email,
        password,
      });

      await login({email, password})
    } catch (error: any) {
      throw Error(error?.message)
    }
  };

  const logout = async () => {
    try {
      await account.deleteSession("current")
      setUser(null)
    } catch (error: any) {
      throw Error(error?.message)
    }
  };

  const getInitialUser = async () => {
    try {
      const response = await account.get()
      setUser(response)
    } catch {
      setUser(null)
    } finally {
      setAuthChecked(true)
    }
  }

  useEffect(() => {
    getInitialUser()
  }, [])

  return (
    <UserContext.Provider value={{authChecked, user, login, register, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const userContext = useContext(UserContext);

  if (!userContext) {
    throw new Error("useUser must be used within UserProvider");
  }

  return userContext;
};
