import React from 'react';
import { CompBtn, CompeCard, CompSub, CompTitle } from '@/styles/sapp-styles/miniApp-styles';
import { Box } from '@mui/material';
import Image from 'next/image';

interface GiftCardProps {
  title: string;
  subtitle: string;
  buttonText: string;
  imageUrl: string;
  imageAlt: string;
}

const GiftCard: React.FC<GiftCardProps> = ({ title, subtitle, buttonText, imageUrl, imageAlt }) => {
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
          <CompBtn>{buttonText}</CompBtn>
        </Box>
        <Box sx={{ paddingRight: "1rem" }}>
          <Image src={imageUrl} height={120} width={130} alt={imageAlt} />
        </Box>
      </CompeCard>
    </Box>
  );
}

export default GiftCard;
