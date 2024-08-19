import { useAuth } from "@/context/AuthProvider";
import { LoadingContext } from "@/context/LoadingProvider";
import { useRouter } from "next/navigation";
import { useContext, useEffect, useState } from "react";

const withAuth = (WrappedComponent: React.ComponentType) => {
  const ComponentWithAuth = (props: any) => {
    const { isAuthenticated, user } = useAuth();
    const { setLoading } = useContext(LoadingContext);
    const router = useRouter();

    console.log("isAuthenticated: ", isAuthenticated);
    console.log("App User: ", user);

    const [hasMounted, setHasMounted] = useState(false);
    useEffect(() => {
      setHasMounted(true);
    }, []);

    useEffect(() => {
      if (hasMounted && !isAuthenticated) {
        setLoading(false);
        router.push("/auth"); // Redirect to login if not authenticated
      }
    }, [isAuthenticated, hasMounted, router]);

    if (!hasMounted || !isAuthenticated) {
      setLoading(false);
      return null;
    }
    return <WrappedComponent {...props} />;
  };

  return ComponentWithAuth;
};

export default withAuth;
