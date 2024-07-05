import React from "react";
import {
  IconWrapper,
  MoneyBox,
  MoneyBoxCards,
  MoneyContainer,
  MoneyTopic,
  TextWrapper,
} from "@/styles/growMoney-styles";
import Image from "next/image";
import { useRouter } from "next/router";
import DefaultLayout from "../layouts";

const MoneyCards = () => {
  const router = useRouter();

  return (
    <DefaultLayout>
      <MoneyContainer>
        <MoneyTopic>
          Grow Your Money
          <picture>
            <source
              srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f4b8/512.webp"
              type="image/webp"
            />
            <img
              src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f4b8/512.gif"
              alt="💸"
              width="32"
              height="32"
            />
          </picture>
        </MoneyTopic>
        <MoneyBoxCards>
          <MoneyBox onClick={() => router.push("/copytrading/proTraders")}>
            <IconWrapper>
              <Image src="/Copy.svg" height={24} width={24} alt="" />
            </IconWrapper>
            <TextWrapper>Copy Trading</TextWrapper>
          </MoneyBox>
          <MoneyBox>
            <IconWrapper>
              <Image src="/Save.svg" height={24} width={24} alt="" />
            </IconWrapper>
            <TextWrapper>Save & Earn</TextWrapper>
          </MoneyBox>
          <MoneyBox onClick={() => router.push("/instant-pay/ip2p")}>
            <IconWrapper>
              <Image src="/IP2P.svg" height={24} width={24} alt="" />
            </IconWrapper>
            <TextWrapper>IP2P</TextWrapper>
          </MoneyBox>
          <MoneyBox onClick={() => router.push("/copytrading/miniapp")}>
            <IconWrapper>
              <Image src="/Wallet.svg" height={24} width={24} alt="" />
            </IconWrapper>
            <TextWrapper>Social Finance</TextWrapper>
          </MoneyBox>
        </MoneyBoxCards>
      </MoneyContainer>
    </DefaultLayout>
  );
};

export default MoneyCards;
