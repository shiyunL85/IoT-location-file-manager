import { message } from 'antd';

export const checkMetaMaskInstallation = () => {
  const { ethereum } = window;
  if (!ethereum || !ethereum.isMetaMask) {
    message.error('MetaMask not installed. Redirecting to download page...', 3);
    window.open('https://metamask.io/download/', '_blank');
    return false;
  }
  return true;
};

export const connectWithMetaMask = async () => {
  try {
    if (!checkMetaMaskInstallation()) return null;

    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts'
    });

    if (!accounts || accounts.length === 0) {
      message.error('No accounts found. Please connect to MetaMask');
      return null;
    }

    const account = accounts[0];
    
    // Store user address in local storage
    localStorage.setItem('userAddress', account);
    
    // Notify backend about new connection
    try {
      await fetch('/api/auth/connect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address: account })
      });
    } catch (error) {
      console.error('Failed to notify backend:', error);
      // Don't fail the connection if backend notification fails
    }

    return account;
  } catch (error) {
    if (error.code === 4001) {
      message.error('Please connect to MetaMask.');
    } else {
      message.error('Failed to connect to MetaMask');
      console.error(error);
    }
    return null;
  }
};

export const checkUserLoggedIn = () => {
  const address = localStorage.getItem('userAddress');
  if (!address) return false;

  // Verify the address is still connected in MetaMask
  const verifyConnection = async () => {
    if (!window.ethereum) return false;
    
    try {
      const accounts = await window.ethereum.request({ method: 'eth_accounts' });
      return accounts[0] === address;
    } catch {
      return false;
    }
  };

  return verifyConnection();
};

// Listen for account changes
export const setupAccountListener = (onAccountChange) => {
  if (window.ethereum) {
    window.ethereum.on('accountsChanged', (accounts) => {
      if (accounts.length === 0) {
        localStorage.removeItem('userAddress');
        onAccountChange(null);
      } else {
        localStorage.setItem('userAddress', accounts[0]);
        onAccountChange(accounts[0]);
      }
    });
  }
};