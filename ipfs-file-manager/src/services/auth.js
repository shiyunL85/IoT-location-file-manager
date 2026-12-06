export async function readWallet() {
  const ethereum = window.ethereum;
  if (!ethereum) return null;

  const [accounts, chainId] = await Promise.all([
    ethereum.request({ method: 'eth_accounts' }),
    ethereum.request({ method: 'eth_chainId' }),
  ]);
  return accounts[0] ? { account: accounts[0], chainId: window.BigInt(chainId).toString() } : null;
}

export async function connectWithMetaMask() {
  if (!window.ethereum) {
    throw new Error('Install MetaMask to connect your wallet.');
  }

  const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
  if (accounts.length === 0) {
    throw new Error('No wallet account was authorized.');
  }
}
