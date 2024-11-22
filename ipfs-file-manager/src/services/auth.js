import { message } from 'antd';

export const checkMetaMaskInstallation = () => {
  const { ethereum } = window;
  if (!ethereum || !ethereum.isMetaMask) {
    message.error('MetaMask is not installed. Redirecting to the download page...', 3);
    window.open('https://metamask.io/download/', '_blank');
    return false;
  }
  return true;
};

export const connectWithMetaMask = async () => {
  try {
    if (!checkMetaMaskInstallation()) return null;

    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts',
    });

    if (!accounts || accounts.length === 0) {
      message.error('No accounts found. Please connect to MetaMask.', 3);
      return null;
    }

    const account = accounts[0];

    // Store the user address in localStorage
    localStorage.setItem('userAddress', account);
    message.success(`MetaMask login successful. Address: ${account}`, 3);

    // Notify the backend about the successful connection
    try {
      const response = await fetch('/api/auth/connect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address: account }),
      });

      if (!response.ok) {
        throw new Error(`Backend error: ${response.statusText}`);
      }
    } catch (error) {
      console.error('Unable to notify backend about the connection:', error);
      message.warning('Login successful, but backend connection failed. Please try again later.', 3);
    }

    return account;
  } catch (error) {
    if (error.code === 4001) {
      // User rejected the connection
      message.warning('MetaMask connection request was canceled.', 3);
    } else {
      // Other errors
      message.error('MetaMask connection failed. Please check your wallet settings or refresh the page.', 3);
      console.error('Connection error:', error);
    }
    return null;
  }
};

export const checkUserLoggedIn = async () => {
  const address = localStorage.getItem('userAddress');
  if (!address) {
    message.info('User is not logged in. Please connect to MetaMask.', 3);
    return false;
  }

  if (!window.ethereum) {
    message.error('MetaMask is not detected. Please refresh the page or reinstall the extension.', 3);
    return false;
  }

  try {
    const accounts = await window.ethereum.request({ method: 'eth_accounts' });
    if (accounts.includes(address)) {
      message.success('User is already logged in.', 2);
      return true;
    } else {
      message.warning('Login session has expired. Please log in again.', 3);
      localStorage.removeItem('userAddress');
      return false;
    }
  } catch (error) {
    console.error('Error occurred while checking login status:', error);
    message.error('Unable to verify login status. Please try again later.', 3);
    return false;
  }
};

// Listen for account changes
export const setupAccountListener = (onAccountChange) => {
  if (window.ethereum) {
    window.ethereum.on('accountsChanged', (accounts) => {
      if (accounts.length === 0) {
        localStorage.removeItem('userAddress');
        message.info('Account disconnected. Please log in again.', 3);
        onAccountChange(null);
      } else {
        const newAccount = accounts[0];
        localStorage.setItem('userAddress', newAccount);
        message.success(`Switched to a new account: ${newAccount}`, 3);
        onAccountChange(newAccount);
      }
    });
  } else {
    message.error('MetaMask is not installed or unavailable.', 3);
  }
};
