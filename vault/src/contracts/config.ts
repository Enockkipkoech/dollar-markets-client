import { VAULT_ABI } from "./abis/vault";
import { STRATEGY_ABI } from "./abis/strategy";
import { ethers, getAddress, AddressLike } from "ethers";
export const contracts: {
  [key: string]: {
    address?: any;
    abi: any[];
  };
} = {
  vault: {
    address: "0x7B846526821F4caB2898540c8800E7dCd8aEa1D6",
    abi: VAULT_ABI,
  },
  strategy: {
    address: "0xA97Ad7a036E390Bf6e996dc12059819A3Fe7800c",
    abi: STRATEGY_ABI,
  },
  erc20: {
    abi: [],
  },
};
