import React, { useEffect, useState } from "react";
import DefaultLayout from "@/components/layouts";
import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  Popover,
  useTheme,
} from "@mui/material";
import {
  ProfileContainer,
  UserAvator,
} from "@/styles/profile-styles/userProfile-styles";
import CommonInput from "./CommonInput";
import { UPDATE_USER_QUERY } from "@/queries/auth";
import { useMutation } from "@apollo/client";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useRouter } from "next/router";
import { User } from "@/types/auth";
import toast from "react-hot-toast";
import Avatar1 from "../../../../public/nav/Avatar1.svg";
import Avatar2 from "../../../../public/nav/Avatar2.svg";
import Avatar3 from "../../../../public/nav/Avatar3.svg";
import Avatar4 from "../../../../public/nav/Avatar4.svg";
import Avatar5 from "../../../../public/nav/Avatar5.svg";
import PinterestIcon from "@mui/icons-material/Pinterest";
import Image from "next/image";
import { BlueButton } from "@/styles/Buttons";

interface UserProfileProps {
  currentUser: User | null;
}

const UserProfile: React.FC<UserProfileProps> = ({ currentUser }) => {
  const theme = useTheme();
  const router = useRouter();
  const [user, setUser] = React.useState<User | null>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedAvatar, setSelectedAvatar] = useState<string>(Avatar1);

  const [
    updateProfile,
    { loading: profileLoading, data: userData, error: profileError },
  ] = useMutation(UPDATE_USER_QUERY);

  useEffect(() => {
    setUser(currentUser);
    setSelectedAvatar(currentUser?.photo || Avatar1);
  }, [currentUser]);

  const handleUpdateProfile = async () => {
    try {
      await updateProfile({
        variables: {
          input: {
            username: user?.username,
            email: user?.email,
            firstName: user?.firstName,
            lastName: user?.lastName,
            photo: selectedAvatar,
            phone: user?.phone,
          },
        },
      });
      toast.success("Successfully updated your profile!");
    } catch (error) {
      toast.error("Error updating profile");
      console.error('Update profile error:', error);
    }
  };

  const handleChangeUserInfo = (e: any) => {
    setUser({ ...user, [e.target.name]: e.target.value } as User);
  };

  const handleAvatarClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleAvatarSelect = (avatar: string) => {
    setSelectedAvatar(avatar);
    setAnchorEl(null);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  return (
    <DefaultLayout>
      <ProfileContainer>
        <Box
          sx={{ display: "flex", alignItems: "left", width: "100%" }}
          onClick={() => router.push("/")}
        >
          <ArrowBackIcon
            sx={{
              color: theme.palette.secondary.main,
              marginRight: "90%",
              cursor: "pointer",
            }}
          />
        </Box>
        <Box position="relative">
          <UserAvator onClick={handleAvatarClick}>
            <Image
              src={selectedAvatar}
              alt="Selected Avatar"
              width={100}
              height={100}
              style={{ borderRadius: "50%" }}
            />
            <Box
              sx={{
                position: "absolute",
                bottom: 0,
                right:0,
                borderRadius: "50%",
                cursor: "pointer",
              }}
            >
              <PinterestIcon />
            </Box>
          </UserAvator>
          <Popover
            id={id}
            open={open}
            anchorEl={anchorEl}
            onClose={handleClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "center",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "center",
            }}
            sx={{ borderRadius: "10px"}}
          >
            <Box p={2} sx={{ display: "flex", background: "#D6FC3E" }}>
              {[Avatar1, Avatar2, Avatar3, Avatar4, Avatar5].map(
                (avatar, index) => (
                  <Box
                    key={index}
                    sx={{
                      marginBottom: 1,
                      borderRadius: "50%",
                      display: "flex",
                      justifyContent: "space-between"
                    }}
                  >
                    <Image
                      src={avatar}
                      height={50}
                      width={50}
                      alt=""
                      onClick={() => handleAvatarSelect(avatar)}
                      style={{ cursor: "pointer", borderRadius: "50%" }}
                    />
                  </Box>
                )
              )}
            </Box>
          </Popover>
        </Box>
        <Box>
          <CommonInput
            handleChangeUserInfo={handleChangeUserInfo}
            fields={[
              { name: "email", value: user?.email! },
              { name: "firstName", value: user?.firstName! },
              { name: "lastName", value: user?.lastName! },
              { name: "username", value: user?.username! },
              { name: "phone number", value: user?.phone! },
            ]}
          />
        </Box>
        <Box onClick={() => handleUpdateProfile()}>
          {profileLoading ? (
            <CircularProgress sx={{ color: "#fff" }} />
          ) : (
            <>
              <BlueButton
                sx={{
                  fontFamily: "DM Sans",
                  fontWeight: 700,
                  fontSize: "14px",
                  color: "#131316",
                  width: "100%",
                  padding: "0 6rem"
                }}
              >
                Update
              </BlueButton>
            </>
          )}
        </Box>
      </ProfileContainer>
    </DefaultLayout>
  );
};

export default UserProfile;
