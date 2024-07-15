import React, { useState } from "react";

import { useSendTransaction, useWaitForTransactionReceipt } from "wagmi";

export function Withdraw() {
  const [amount, setAmount] = useState("");
  const [wallet, setWallet] = useState("");

  const { sendTransaction, data: hash, isPending } = useSendTransaction();

  const performWithdraw = async () => {};

  const { isLoading, isSuccess } = useWaitForTransactionReceipt({ hash });

  return (
    <div>
      <h1>Withdraw</h1>
      <input
        type="text"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Amount"
      />
      <input
        type="text"
        value={wallet}
        onChange={(e) => setWallet(e.target.value)}
        placeholder="Wallet"
      />
      <button onClick={performWithdraw}>Withdraw</button>
      {isPending && <p>Withdrawal in progress...</p>}
      {isSuccess && <p>Withdrawal successful!</p>}
    </div>
  );
}
