import { useAuth } from "@/context/AuthProvider";
import { useEffect } from "react";
import { useRouter } from "next/router";

const AuthWapper = ({ children }) => {
  const ctx = useAuth();

  const router = useRouter();

  useEffect(() => {
    if (!ctx?.user) {
      router.push("/login");
    }
  }, [router, ctx?.user]);

  if (!ctx?.user) {
    return <p>Not authenticated</p>;
  }

  return <>{children}</>;
};

export default AuthWapper;
