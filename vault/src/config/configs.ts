import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { bsc, bscTestnet, sepolia } from "wagmi/chains";

const config = getDefaultConfig({
  appName: "Dollars App",
  projectId: process.env.NEXT_PUBLIC_PROJECT_ID!,
  chains: [bsc, bscTestnet, sepolia],
  ssr: true,
});

export default config;
