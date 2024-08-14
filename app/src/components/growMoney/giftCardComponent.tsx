import React, { useState } from 'react';
import { CompBtn, CompeCard, CompSub, CompTitle } from '@/styles/sapp-styles/miniApp-styles';
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Tooltip, Typography } from '@mui/material';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { GET_CURRENT_USER_QUERY } from '@/queries/auth';
import { useQuery } from '@apollo/client';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

interface GiftCardProps {
  title: string;
  subtitle: string;
  buttonText: string;
  imageUrl: string;
  imageAlt: string;
}

const GiftCard: React.FC<GiftCardProps> = ({ title, subtitle, buttonText, imageUrl, imageAlt }) => {
  const router = useRouter();
  const [inviteLink, setInviteLink] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { loading: currentUserLoading, data: currentUserData } = useQuery(GET_CURRENT_USER_QUERY);

  const handleInviteClick = () => {
    if (currentUserData?.currentUser?.id) {
      const userId = currentUserData.currentUser.id;
      const generatedInviteLink = `https://dollarsapp.me?ref=${userId}`;
      setInviteLink(generatedInviteLink);
      setIsModalOpen(true); // Open the modal when the link is generated
    } else {
      console.error("User ID not found");
    }
  };

  const handleCopyClick = () => {
    if (inviteLink) {
      navigator.clipboard.writeText(inviteLink);
      alert('Invite link copied to clipboard!');
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const truncateLink = (link: string, maxLength: number) => {
    if (link.length > maxLength) {
      return `${link.substring(0, maxLength)}...`;
    }
    return link;
  };

  if (currentUserLoading) return <p>Loading...</p>;


  return (
    <Box>
      <CompeCard>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-evenly",
            flexDirection: "column",
          }}
        >
          <CompTitle>{title}</CompTitle>
          <CompSub>{subtitle}</CompSub>
          <CompBtn onClick={handleInviteClick}>{buttonText}</CompBtn>
        </Box>
        <Box sx={{ paddingRight: "1rem" }}>
          <Image src={imageUrl} height={120} width={130} alt={imageAlt} />
        </Box>
      </CompeCard>

      <Dialog open={isModalOpen} onClose={handleCloseModal}>
        <DialogContent>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              mt: 2,
              p: 1,
              border: '1px solid #ccc',
              borderRadius: '14px',
              color: "#000"
            }}
          >
            <Typography variant="body2" sx={{ mr: 1, fontFamily: "DM Sans" }}>
              {truncateLink(inviteLink || '', 30)}
            </Typography>
            <Tooltip title="Copy to clipboard">
              <IconButton onClick={handleCopyClick}>
                <ContentCopyIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal} sx={{ fontFamily: "DM Sans"}}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default GiftCard;
