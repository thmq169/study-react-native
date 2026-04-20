import { useUser } from "@/contexts/user-provider";
import { router } from "expo-router";
import React, { useEffect } from "react";
import ThemedLoader from "../theme/ThemedLoader";

const GuestOnly = ({ children }: { children: React.ReactNode }) => {
  const { authChecked, user } = useUser();

  useEffect(() => {
    if (authChecked && user !== null) {
      router.replace("/profile");
    }
  }, [authChecked, user]);

  if (!authChecked || user) {
    return (
      <ThemedLoader />
    );
  }

  return children;
};

export default GuestOnly;
