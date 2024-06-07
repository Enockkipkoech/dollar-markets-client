import React from "react";
import UserProfile from "@/components/navbar/Profile";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import { useAuth } from "@/context/AuthProvider";

const index = () => {
  const { user } = useAuth();
  return (
    <AuthRequireWrapper>
      <UserProfile currentUser={user} />
    </AuthRequireWrapper>
  );
};

export default index;
