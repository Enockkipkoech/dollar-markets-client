import React, { useEffect } from "react";
import DefaultLayout from "@/components/layouts";
import {
  Box,
  Button,
  CircularProgress,
} from "@mui/material";
import {
  ProfileContainer,
  UserAvator,
} from "@/styles/profile-styles/userProfile-styles";
import CommonInput from "./CommonInput";
import { UPDATE_USER_QUERY } from "@/queries/auth";
import { useMutation } from "@apollo/client";
import { FaChevronLeft } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa";
import { useRouter } from "next/router";
import { User } from "@/types/auth";
import toast from "react-hot-toast";

interface UserProfileProps {
  currentUser: User | null;
}

const UserProfile: React.FC<UserProfileProps> = ({ currentUser }) => {
  const [
    updateProfile,
    { loading: profileLoading, data: userData, error: profileError },
  ] = useMutation(UPDATE_USER_QUERY);
  const router = useRouter();
  const [user, setUser] = React.useState<User | null>(null);

  console.log("Current User", currentUser);

  useEffect(() => {
    setUser(currentUser);
    console.log("User", user);
  }, [currentUser]);

  const handleUpdateProfile = async () => {
    try {
      const response = await updateProfile({
        variables: {
          input: {
            username: user?.username,
            email: user?.email,
            firstName: user?.firstName,
            lastName: user?.lastName,
            photo: user?.photo,
            phoneNo: user?.phone,
          },
        },
      });
      toast.success("Succefully updated your profile!");
    } catch (error) {
      toast.error("Error updating profile");
    }
  };

  const handleChangeUserInfo = (e: any) => {
    setUser({ ...user, [e.target.name]: e.target.value } as User);
  };

  return (
    <DefaultLayout>
      <ProfileContainer>
        <Box
          sx={{ display: "flex", alignItems: "left", width: "100%" }}
          onClick={() => router.push("/")}
        >
          <FaChevronLeft style={{ color: "gray", fontSize: "5" }} />
        </Box>
        <UserAvator>
          <FaRegUser style={{ fontSize: "50" }} />
        </UserAvator>
        <Box>
          <CommonInput
            handleChangeUserInfo={handleChangeUserInfo}
            fields={[
              { name: "email", value: user?.email! },
              { name: "firstName", value: user?.firstName! },
              { name: "lastName", value: user?.lastName! },
              { name: "username", value: user?.username! },
              {name: "phone number", value: user?.phone!}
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
