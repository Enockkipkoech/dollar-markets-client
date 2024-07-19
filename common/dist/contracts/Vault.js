"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VaultWrapper = void 0;
const ethers_1 = require("ethers");
const config_1 = require("./../config");
class VaultWrapper {
    constructor(signer) {
        this.address = config_1.contracts.vault.address;
        this.abi = config_1.contracts.vault.abi;
        this.contract = new ethers_1.ethers.Contract(this.address, this.abi, signer);
    }
    async getCopyTraders() {
        try {
            return await this.contract.copyTraders();
        }
        catch (error) {
            return [];
        }
    }
    async getOwner() {
        try {
            return await this.contract.owner();
        }
        catch (error) {
            return "";
        }
    }
    getUserBalancesByToken(token, user) {
        try {
            return this.contract.balances(token, user);
        }
        catch (error) {
            console.log("Error: ", error);
            return 0;
        }
    }
    async checkAllowedToken(token) {
        try {
            return await this.contract.allowedTokens(token);
        }
        catch (error) {
            return false;
        }
    }
    async getManager() {
        try {
            return await this.contract.manager();
        }
        catch (error) {
            return "";
        }
    }
    async setAllowedToken(token) {
        try {
            await this.contract.setAllowedToken(token);
        }
        catch (error) {
            console.log("Error: ", error);
        }
    }
    async withdraw(token, to, amount, leverage) {
        try {
            await this.contract.withdraw(token, to, amount, leverage);
            return "Successfully made a withdrawal";
        }
        catch (error) {
            console.log("Error: ", error);
            return "Error making a withdrawal";
        }
    }
    async setManager(address) {
        try {
            return await this.contract.setManager(address);
        }
        catch (error) {
            return "";
        }
    }
    async swapTokens(tokenIn, tokenOut, amount) {
        try {
            await this.contract.swapTokens(tokenIn, tokenOut, amount);
            return "Successfully swapped tokens";
        }
        catch (error) {
            console.log("Error: ", error);
            return "Error swapping tokens";
        }
    }
    async makeCopyTrade(token, amount, userName, leverage, userId, lockPeriod, userWallet) {
        try {
            await this.contract.makeCopyTrade(token, amount, userName, leverage, userId, lockPeriod, userWallet);
            return "Successfully made a copy trade";
        }
        catch (error) {
            console.log("Error: ", error);
            return "Error making a copy trade";
        }
    }
}
exports.VaultWrapper = VaultWrapper;
//# sourceMappingURL=Vault.js.map