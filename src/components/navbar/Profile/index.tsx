import React from "react";
import DefaultLayout from "@/components/layouts";
import { Box, Button, CircularProgress } from "@mui/material";
import {
  ProfileContainer,
  UserAvator,
} from "@/styles/profile-styles/userProfile-styles";
import CommonInput from "./CommonInput";
import { UPDATE_USER_QUERY } from "@/queries/auth";
import { useMutation } from "@apollo/client";

const UserProfile = () => {
  const [
    updateProfile,
    { loading: profileLoading, data: userData, error: profileError },
  ] = useMutation(UPDATE_USER_QUERY);

  console.log("userData", userData);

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

      console.log("response", response);
    } catch (error) {
      console.log("error", error);
    }
  };

  return (
    <DefaultLayout>
      <ProfileContainer>
        <UserAvator>Profile</UserAvator>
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
