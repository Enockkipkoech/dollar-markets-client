import { useContext, useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useQuery } from "@apollo/client";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import LoadingOverlay from "@/components/Loading/LoadingOverlay";
import { AuthContext } from "./authContext";
import { User } from "@/types/auth";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  const {
    loading: currentUserLoading,
    data: currentUserData,
    refetch: refetchCurrentUser,
  } = useQuery(GET_CURRENT_USER_QUERY, {
    variables: {},
  });

  useEffect(() => {
    if (currentUserData) {
      // console.log("currentUserData: ", currentUserData);
      setUser(currentUserData.currentUser);
    } else {
      setUser(null);
    }
  }, [currentUserData, router]);

  return currentUserLoading ? (
    <LoadingOverlay />
  ) : (
    <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
