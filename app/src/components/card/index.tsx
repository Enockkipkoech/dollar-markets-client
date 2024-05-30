import React, { useState } from "react";
import {
  CardConstants,
  CardHead,
  CardLogos,
  CardOptionContainer,
  CardTitle,
  CardWrapper,
} from "@/styles/card-styles";
import { Box, InputAdornment, TextField, Typography } from "@mui/material";
import Image from "next/image";
import CommonButton from "../commonBtn";
import SuccessCardPayment from "../modals/successCardPayment";

const CardOption = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubscribe = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  return (
    <CardOptionContainer>
      <CardWrapper>
        <CardTitle>Pay Via Card</CardTitle>
        <Box sx={{ mt: 2 }}>
          <Box
            component="form"
            noValidate
            autoComplete="off"
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              maxWidth: "45ch",
              width: "100%",
            }}
          >
            <Box>
              <CardHead>Name on Card</CardHead>
              <TextField
                id="outlined-required"
                label=""
                placeholder="Mobbin"
                type="text"
                fullWidth
                sx={{
                  "& .MuiInputBase-input": {
                    fontFamily: "Montserrat",
                  },
                  "& .MuiInputBase-input::placeholder": {
                    fontFamily: "Montserrat",
                  },
                  pt: "5px",
                }}
              />
            </Box>
            <Box sx={{ mt: "1rem" }}>
              <CardHead>Card Number</CardHead>
              <TextField
                id="outlined-required"
                label=""
                type="text"
                placeholder="XXXX XXXX XXXX XX"
                fullWidth
                sx={{
                  "& .MuiInputBase-input": {
                    fontFamily: "Montserrat",
                  },
                  "& .MuiInputBase-input::placeholder": {
                    fontFamily: "Montserrat",
                  },
                  pt: "5px",
                }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <Image
                        src="/visa.png"
                        alt="Card Icon"
                        width={80}
                        height={20}
                        style={{ objectFit: "contain" }}
                      />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
            <CardConstants>
              <Box>
                <CardHead>Expiration</CardHead>
                <TextField
                  id="outlined-required"
                  label=""
                  placeholder="MM/YY"
                  type="text"
                  fullWidth
                  sx={{
                    "& .MuiInputBase-input": {
                      fontFamily: "Montserrat",
                    },
                    "& .MuiInputBase-input::placeholder": {
                      fontFamily: "Montserrat",
                    },
                    pt: "5px",
                  }}
                />
              </Box>

              <Box>
                <CardHead>CVC</CardHead>
                <TextField
                  id="outlined-required"
                  label=""
                  placeholder="123"
                  type="text"
                  fullWidth
                  sx={{
                    "& .MuiInputBase-input": {
                      fontFamily: "Montserrat",
                    },
                    "& .MuiInputBase-input::placeholder": {
                      fontFamily: "Montserrat",
                    },
                    pt: "5px",
                  }}
                />
              </Box>
            </CardConstants>
            <CardLogos>
              <Image
                src="/Visa.svg"
                alt="Card Icon"
                width={80}
                height={20}
                style={{ objectFit: "contain" }}
              />
              <Image
                src="/MasterCard.svg"
                alt="Card Icon"
                width={50}
                height={40}
                style={{ objectFit: "contain" }}
              />
              <Image
                src="/AmericaExpress.svg"
                alt="Card Icon"
                width={50}
                height={30}
                style={{ objectFit: "contain" }}
              />
            </CardLogos>
          </Box>
        </Box>
        <CommonButton text="Subscribe" onClick={handleSubscribe} />

        {isModalOpen && (
          <SuccessCardPayment
            onClose={handleCloseModal}
            successMessage={
              "You have subscribed to the DollarMarkets Monthly Plan"
            }
          />
        )}
      </CardWrapper>
    </CardOptionContainer>
  );
};

export default CardOption;
