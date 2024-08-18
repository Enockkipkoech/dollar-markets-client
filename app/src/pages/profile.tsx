import React from "react";
import UserProfile from "@/components/navbar/Profile";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import { useAuth } from "@/context/AuthProvider";
import withAuth from "@/wraps/withAuth";

const index = () => {
  const { user } = useAuth();
  return <UserProfile currentUser={user} />;
};

export default withAuth(index);
