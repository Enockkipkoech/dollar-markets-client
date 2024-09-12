import React, { ComponentType } from "react";
import { useAuth } from "@/context/AuthProvider";
import { LoadingContext } from "@/context/LoadingProvider";
import { useRouter } from "next/navigation";
import { useContext, useEffect, useState } from "react";

const withAuth = <P extends object>(WrappedComponent: ComponentType<P>) => {
  const ComponentWithAuth: React.FC<P> = (props: P) => {
    const { isAuthenticated, user } = useAuth();
    const { setLoading } = useContext(LoadingContext);
    const router = useRouter();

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
