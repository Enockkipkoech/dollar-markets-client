import React from "react";
import DefaultLayout from "@/components/layouts";
import { Box, Button, CircularProgress } from "@mui/material";
import {
  ProfileContainer,
  UserAvator,
} from "@/styles/profile-styles/userProfile-styles";
import CommonInput from "./commonInput";
import { UPDATE_USER_QUERY } from "@/queries/auth";
import { useMutation } from "@apollo/client";
import { FaChevronLeft } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa";
import { useRouter } from "next/router";
import toast from "react-hot-toast";

const UserProfile = () => {
  const [
    updateProfile,
    { loading: profileLoading, data: userData, error: profileError },
  ] = useMutation(UPDATE_USER_QUERY);
  const router = useRouter();

  const handleUpdateProfile = async () => {
    try {
      const response = await updateProfile({
        variables: {
          input: {
            email: "",
            firstName: "",
            lastName: "",
            username: "",
          },
        },
      });
    } catch (error) {
      toast.error("An error occurred");
    }
  };

  return (
    <DefaultLayout>
      <ProfileContainer>
        <Box
          sx={{ display: "flex", alignItems: "left", width: "100%" }}
          onClick={() => router.push("/")}
        >
          <FaChevronLeft style={{ color: "gray" }} />
        </Box>
        <UserAvator>
          <FaRegUser style={{ fontSize: "70" }} />
        </UserAvator>
        <Box>
          <CommonInput
            fields={[
              { name: "email", value: "" },
              { name: "firstName", value: "" },
              { name: "lastName", value: "" },
              { name: "username", value: "" },
            ]}
          />
        </Box>
        <Button
          variant="contained"
          sx={{ width: "200px" }}
          onClick={() => handleUpdateProfile()}
        >
          {profileLoading ? (
            <CircularProgress sx={{ color: "#fff" }} />
          ) : (
            <>Update</>
          )}
        </Button>
      </ProfileContainer>
    </DefaultLayout>
  );
};

export default UserProfile;
