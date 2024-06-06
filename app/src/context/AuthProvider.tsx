import { useContext, useState, useEffect } from "react";
import { useRouter } from "next/router";
import { AuthContext, AuthContextType } from "./authContext";

import { useQuery } from "@apollo/client";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import LoadingOverlay from "@/components/Loading/LoadingOverlay";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const router = useRouter();

  const {
    loading: currentUserLoading,
    refetch: refetchCurrentUser,
    data: currentUserData,
  } = useQuery(GET_CURRENT_USER_QUERY, {
    variables: {},
  });

  // console.log("currentUserData", currentUserData);

  useEffect(() => {
    if (currentUserData) {
      setUser(currentUserData.currentUser);
    }
    const interval = setInterval(() => {
      refetchCurrentUser();
    }, 1000 * 60);
    return () => clearInterval(interval);
  }, [router, currentUserData, refetchCurrentUser]);

  return currentUserLoading ? (
    <LoadingOverlay />
  ) : (
    <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  return context!;
};
