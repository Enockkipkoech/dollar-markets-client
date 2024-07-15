import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { mainnet, bsc, bscTestnet } from "wagmi/chains";

const config = getDefaultConfig({
  appName: "Dollars App",
  projectId: process.env.NEXT_PUBLIC_PROJECT_ID!,
  chains: [bsc, bscTestnet],
  ssr: true,
});

export default config;
