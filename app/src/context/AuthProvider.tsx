import { useContext, useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useQuery } from "@apollo/client";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import LoadingOverlay from "@/components/Loading/LoadingOverlay";
import { AuthContext } from "./authContext";
import { User } from "@/types/auth";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  const {
    loading: currentUserLoading,
    data,
    refetch,
  } = useQuery(GET_CURRENT_USER_QUERY, {
    variables: {},
  });


  useEffect(() => {
    if (data) {
      console.log("User Info: ", data?.currentUser);
      setUser(data.currentUser);
      setIsAuthenticated(true);
    } else {
      setUser(null);
      setIsAuthenticated(false);
    }
  }, [data, router]);

  return currentUserLoading ? (
    <LoadingOverlay />
  ) : (
    <AuthContext.Provider value={{ user, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
