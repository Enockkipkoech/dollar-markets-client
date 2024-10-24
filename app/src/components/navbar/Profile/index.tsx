import React, { useEffect, useState } from "react";
import DefaultLayout from "@/components/layouts";
import {
  Box,
  CircularProgress,
  IconButton,
  Popover,
  useTheme,
} from "@mui/material";
import {
  ProfileContainer,
  UserAvator,
} from "@/styles/profile-styles/userProfile-styles";
import CommonInput from "./CommonInput";
import { GET_CURRENT_USER_QUERY, UPDATE_USER_QUERY } from "@/queries/auth";
import { useMutation, useQuery } from "@apollo/client";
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
import CurrencySelector from "@/components/modals/PriceDropdown";
import { FlexRowItems } from "@/styles/account-styles";
import { inputContainerStyles } from "@/components/modals/SendCrytpoModal";
import ContentPasteIcon from "@mui/icons-material/ContentPaste";
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";

interface UserProfileProps {
  currentUser: User | null;
}

const UserProfile: React.FC<UserProfileProps> = ({ currentUser }) => {
  const theme = useTheme();
  const router = useRouter();
  const [user, setUser] = React.useState<User | null>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedAvatar, setSelectedAvatar] = useState<any>(1);
  const [avatar, setAvatar] = useState<string>(Avatar1);
  const [currency, setCurrency] = useState<string>("");
  const [canShare, setCanShare] = useState(true);

  const [
    updateProfile,
    { loading: profileLoading, data: userData, error: profileError },
  ] = useMutation(UPDATE_USER_QUERY);

  const { loading: currentUserLoading, data: currentUserData } = useQuery(
    GET_CURRENT_USER_QUERY
  );

  useEffect(() => {
    setUser(currentUser);

    if (currentUser?.photo && !currentUser?.photo.includes("avatar")) {
      const val = Number(currentUser ? currentUser.photo : "1");
      if (val === 1) {
        setAvatar(Avatar1);
      } else if (val === 2) {
        setAvatar(Avatar2);
      } else if (val === 3) {
        setAvatar(Avatar3);
      } else if (val === 4) {
        setAvatar(Avatar4);
      } else if (val === 5) {
        setAvatar(Avatar5);
      }
    }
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
            photo: selectedAvatar?.toString(),
          },
        },
      });
      toast.success("Successfully updated your profile!");
    } catch (error) {
      toast.error("Error updating profile");
      console.error("Update profile error:", error);
    }
  };

  const handleChangeUserInfo = (e: any) => {
    setUser({ ...user, [e.target.name]: e.target.value } as User);
  };

  const handleAvatarClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleAvatarSelect = (avatar: any) => {
    const val = extractNumberFromAvatarString(avatar.src);
    setSelectedAvatar(1);

    if (val === 1) {
      setAvatar(Avatar1);
      setSelectedAvatar(1);
    } else if (val === 2) {
      setAvatar(Avatar2);
      setSelectedAvatar(2);
    } else if (val === 3) {
      setAvatar(Avatar3);
      setSelectedAvatar(3);
    } else if (val === 4) {
      setAvatar(Avatar4);
      setSelectedAvatar(4);
    } else if (val === 5) {
      setAvatar(Avatar5);
      setSelectedAvatar(5);
    }
    setAnchorEl(null);
  };

  function extractNumberFromAvatarString(avatarString) {
    const match = avatarString.match(/\d+/);
    return match ? parseInt(match[0], 10) : null;
  }

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleCurrencyChange = (
    event: React.ChangeEvent<{ value: unknown }>
  ) => {
    setCurrency(event.target.value as string);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  //referral link
  const referralLink = currentUserData?.currentUser?.referralLink || null;

  const handleCopyReferralLink = () => {
    if (referralLink !== null) {
      navigator.clipboard.writeText(referralLink);
      toast.success("Link copied");
    }
  };

  const handleShareReferralLink = async () => {
    if (navigator.canShare && navigator.canShare({ text: referralLink })) {
      try {
        await navigator.share({
          text: `${referralLink}`,
        });
      } catch (error) {
        console.error("Error sharing Link", error);
      }
    }
  };

  useEffect(() => {
    if (!navigator.canShare) {
      setCanShare(false);
    }
  }, []);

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
              src={avatar}
              alt="Selected Avatar"
              width={100}
              height={100}
              style={{ borderRadius: "50%" }}
            />
            <Box
              sx={{
                position: "absolute",
                bottom: 0,
                right: 0,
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
            sx={{ borderRadius: "10px" }}
          >
            <Box p={2} sx={{ display: "flex", background: "#D6FC3E" }}>
              {[Avatar1, Avatar2, Avatar3, Avatar4, Avatar5].map(
                (avtr, index) => (
                  <Box
                    key={index}
                    sx={{
                      marginBottom: 1,
                      borderRadius: "50%",
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    <Image
                      src={avtr}
                      height={50}
                      width={50}
                      alt=""
                      onClick={() => handleAvatarSelect(avtr)}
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
        <CurrencySelector />

        {referralLink !== null && (
          <FlexRowItems
            sx={{
              ...inputContainerStyles,
              width: "calc(100% - 35px) !important",
              marginTop: "-25px",

              svg: {
                color: "#575B66",
                width: "25px",
              },
            }}
          >
            <input type="text" value={referralLink} readOnly />
            {canShare ? (
              <IconButton onClick={() => handleShareReferralLink()}>
                <FileUploadOutlinedIcon />
              </IconButton>
            ) : (
              <IconButton
                sx={{ padding: "2px !important" }}
                onClick={() => handleCopyReferralLink()}
              >
                <ContentPasteIcon sx={{ width: "25px", color: "#575B66" }} />
              </IconButton>
            )}
          </FlexRowItems>
        )}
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
                  padding: "0 6rem",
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
