import { useAuth } from "@/context/AuthProvider";
import { useEffect } from "react";
import { useRouter } from "next/router";

interface DefaultLayoutProps {
  children: React.ReactNode;
}

const AuthRequireWrapper: React.FC<DefaultLayoutProps> = ({ children }) => {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // GEt the authenticated user
    if (typeof window !== "undefined") {
      if (user && router.pathname === "/auth") {
        router.push("/");
      } else if (!user && router.pathname !== "/auth") {
        router.push("/auth");
      }
    }
  }, [user, router]);

  if (!user && router.pathname !== "/auth") {
    return null;
  }

  return <>{children}</>;
};

export default AuthRequireWrapper;
