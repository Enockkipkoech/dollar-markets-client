import { VAULT_ABI } from "./abis/vault";
import { STRATEGY_ABI } from "./abis/strategy";
export const contracts: {
  [key: string]: {
    address?: string;
    abi: any[];
  };
} = {
  vault: {
    address: "",
    abi: VAULT_ABI,
  },
  strategy: {
    address: "",
    abi: STRATEGY_ABI,
  },
  erc20: {
    abi: [],
  },
};
