import { BrowserProvider, Contract, isAddress } from 'ethers';
import { readWallet } from './auth';

const chainId = process.env.REACT_APP_CHAIN_ID?.trim();
const contractAddress = process.env.REACT_APP_CONTRACT_ADDRESS?.trim();
let abiRequest;

function loadAbi() {
  if (!abiRequest) {
    abiRequest = fetch(`${process.env.PUBLIC_URL}/contract_UserInfoManager_sol_UserFileManager.abi`)
      .then((response) => {
        if (!response.ok) throw new Error('Failed to load the file manager contract ABI.');
        return response.json();
      })
      .catch((error) => {
        abiRequest = undefined;
        throw error;
      });
  }
  return abiRequest;
}

export async function verifyWallet(wallet) {
  const current = await readWallet();
  if (current?.account.toLowerCase() !== wallet.account.toLowerCase() ||
      current?.chainId !== wallet.chainId) {
    throw new Error('The wallet account or network changed. Try again with the active wallet.');
  }
}

export async function loadContract(wallet) {
  if (!chainId || !/^[1-9]\d*$/.test(chainId) || !contractAddress || !isAddress(contractAddress)) {
    throw new Error('Set REACT_APP_CHAIN_ID and REACT_APP_CONTRACT_ADDRESS before starting the app.');
  }
  if (wallet.chainId !== chainId) {
    throw new Error(`Switch your wallet to chain ID ${chainId}.`);
  }

  const abi = await loadAbi();
  await verifyWallet(wallet);
  const provider = new BrowserProvider(window.ethereum);
  if (await provider.getCode(contractAddress) === '0x') {
    throw new Error('No contract was found at the configured address on this network.');
  }
  const signer = await provider.getSigner(wallet.account);
  return new Contract(contractAddress, abi, signer);
}

export async function readUserFiles(contract) {
  try {
    const records = await contract.getUserFilesWithIds();
    const files = records.map(({ id, fileName, cid, uploadDate, location }) => ({
      id: id.toString(),
      fileName,
      cid,
      uploadDate: Number(uploadDate) * 1000,
      city: location,
    }));
    return { files, canWrite: true };
  } catch (error) {
    // An older deployment lacks the ID-based interface. Its listing still works.
    const noIdMethod = (error.code === 'CALL_EXCEPTION' && (error.data == null || error.data === '0x')) ||
      (error.code === 'BAD_DATA' && error.value === '0x');
    if (!noIdMethod) throw error;
  }

  const [names, timestamps, cids, locations] = await contract.getUserFiles();
  const files = names.map((fileName, index) => ({
    id: String(index),
    fileName,
    cid: cids[index],
    uploadDate: Number(timestamps[index]) * 1000,
    city: locations[index],
  }));
  return { files, canWrite: false };
}

export async function waitForFileTransaction(transaction) {
  try {
    await transaction.wait();
  } catch (error) {
    if (error.code !== 'TRANSACTION_REPLACED' ||
        error.reason !== 'repriced' ||
        error.receipt?.status !== 1) {
      throw error;
    }
  }
}
