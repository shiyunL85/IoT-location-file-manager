import { BrowserProvider, Contract } from 'ethers';

const contractAddress = '0x79781f3dcf60d9a1113027add8997e4f1df04418';
let contractInstance = null;

// 加载 ABI 和实例化合约
const loadContract = async () => {
  // 如果合约已经实例化，则直接返回
  if (contractInstance) {
    return contractInstance;
  }
  
  try {
    // 使用 fetch 获取 ABI 文件并将其转为 JSON
    const response = await fetch('/contract_UserInfoManager_sol_UserFileManager.abi'); 
    if (!response.ok) {
      throw new Error('Failed to fetch ABI');
    }
    const abi = await response.json();

    // 使用 ethers.js 连接到以太坊网络
    const provider = new BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    // 查看当前用户钱包地址
    const userAddress = signer.getAddress();
    console.log('Connected user address:', userAddress);
    const network = await provider.getNetwork();

    // 输出网络信息
    console.log('Connected chain ID:', network.chainId);
    console.log('Connected network name:', network.name);

    // 使用合约地址、ABI 和 signer 实例化合约
    contractInstance = new Contract(contractAddress, abi, signer);
    
    return contractInstance;
  } catch (error) {
    console.error('Error loading contract:', error);
    throw error;
  }
};

// 获取用户地址
const getUserAddress = async () => {
  if (!window.ethereum) {
    throw new Error('MetaMask is not installed');
  }

  await window.ethereum.request({ method: 'eth_requestAccounts' });
  const provider = new BrowserProvider(window.ethereum);
  const signer = provider.getSigner();
  return await signer.getAddress();
};

export { loadContract, getUserAddress };
