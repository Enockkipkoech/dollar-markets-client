import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { bsc } from "wagmi/chains";

const config = getDefaultConfig({
  appName: "Dollars App",
  projectId: process.env.NEXT_PUBLIC_PROJECT_ID!,
  chains: [bsc],
  ssr: true,
});

export default config;
