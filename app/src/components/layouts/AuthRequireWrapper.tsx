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

    console.log("User: ", user, router.pathname);
    if (!user && router.pathname !== "/auth") {
      router.push("/auth");
    } else if (user && router.pathname === "/auth") {
      router.push("/");
    }
  }, [user, router]);

  if (!user && router.pathname !== "/auth") {
    return null;
  }

  return <>{children}</>;
};

export default AuthRequireWrapper;
