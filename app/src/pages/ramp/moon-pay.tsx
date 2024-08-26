import React, { useState } from "react";
import DefaultLayout from "@/components/layouts";
import { BlueButton } from "@/styles/Buttons";
import { Box } from "@mui/material";
import dynamic from "next/dynamic";

const MoonPayProvider = dynamic(
  () => import("@moonpay/moonpay-react").then((mod) => mod.MoonPayProvider),
  { ssr: false }
);

const MoonPayBuyWidget = dynamic(
  () => import("@moonpay/moonpay-react").then((mod) => mod.MoonPayBuyWidget),
  { ssr: false }
);

export default function MoonPat() {
  const [visible, setVisible] = useState(false);
  return (
    <DefaultLayout>
      <Box>
        <MoonPayProvider
          apiKey="pk_test_7Ycbc7J9gLs10CFBJA8MMxn0YxgRjh1e"
          debug={true}
        >
          <MoonPayBuyWidget
            variant="overlay"
            baseCurrencyCode="usd"
            baseCurrencyAmount="100"
            defaultCurrencyCode="eth"
            visible={visible}
          />
          <BlueButton onClick={() => setVisible(!visible)}>Click Me</BlueButton>
        </MoonPayProvider>
      </Box>
    </DefaultLayout>
  );
}
