"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.contracts = void 0;
const vault_1 = require("./abis/vault");
const strategy_1 = require("./abis/strategy");
const erc20_1 = require("./abis/erc20");
exports.contracts = {
    vault: {
        address: "0x7B846526821F4caB2898540c8800E7dCd8aEa1D6",
        abi: vault_1.VAULT_ABI,
    },
    strategy: {
        address: "0xA97Ad7a036E390Bf6e996dc12059819A3Fe7800c",
        abi: strategy_1.STRATEGY_ABI,
    },
    erc20: {
        abi: erc20_1.ERC20_ABI,
    },
};
//# sourceMappingURL=config.js.map