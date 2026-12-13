import { act } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';
import { loadContract, readUserFiles, verifyWallet, waitForFileTransaction } from './services/ethservice';
import { uploadFileToPinata } from './services/ipfs';
import { getLocation } from './services/location';

jest.mock('./services/ethservice');
jest.mock('./services/ipfs');
jest.mock('./services/location');

const firstAccount = '0x0000000000000000000000000000000000000001';
const secondAccount = '0x0000000000000000000000000000000000000002';

function useInjectedWallet(initialAccounts) {
  let accounts = initialAccounts;
  let chainId = '0x7a69';
  const listeners = new Map();
  window.ethereum = {
    on: jest.fn((event, listener) => listeners.set(event, listener)),
    removeListener: jest.fn((event) => listeners.delete(event)),
    request: jest.fn(async ({ method }) => {
      if (method === 'eth_chainId') return chainId;
      if (method === 'eth_requestAccounts') accounts = [firstAccount];
      return accounts;
    }),
  };

  return {
    switchWallet(nextAccounts, nextChainId = chainId) {
      accounts = nextAccounts;
      chainId = nextChainId;
      listeners.get('accountsChanged')?.(accounts);
      listeners.get('chainChanged')?.(chainId);
    },
  };
}

const fileRecord = (fileName) => ({
  id: '1',
  cid: 'QmExample',
  fileName,
  city: 'Toronto',
  uploadDate: Date.now(),
});

beforeEach(() => {
  jest.resetAllMocks();
  verifyWallet.mockResolvedValue();
  waitForFileTransaction.mockImplementation((transaction) => transaction.wait());
  getLocation.mockResolvedValue({ cityName: 'Toronto', source: 'manual' });
  window.matchMedia = jest.fn().mockReturnValue({
    matches: false,
    addListener: jest.fn(),
    removeListener: jest.fn(),
  });
});

afterEach(() => {
  delete window.ethereum;
});

test('shows the drive without asking to connect on mount', async () => {
  useInjectedWallet([]);
  render(<App />);
  await waitFor(() => expect(window.ethereum.request).toHaveBeenCalledWith({ method: 'eth_accounts' }));
  expect(screen.getByRole('heading', { name: 'GeoChainDrive' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Connect MetaMask' })).toBeInTheDocument();
  expect(window.ethereum.request).not.toHaveBeenCalledWith({ method: 'eth_requestAccounts' });
});

test('refreshes the files when the account and network change', async () => {
  const wallet = useInjectedWallet([firstAccount]);
  loadContract.mockImplementation(async (session) => session);
  readUserFiles.mockImplementation(async ({ account }) => ({
    canWrite: true,
    files: [fileRecord(account === firstAccount ? 'First file' : 'Second file')],
  }));
  render(<App />);
  expect(await screen.findByText('First file')).toBeInTheDocument();

  await act(async () => wallet.switchWallet([secondAccount], '0xaa36a7'));

  expect(await screen.findByText('Second file')).toBeInTheDocument();
  expect(screen.queryByText('First file')).not.toBeInTheDocument();
  expect(loadContract).toHaveBeenLastCalledWith({ account: secondAccount, chainId: '11155111' });
});

test('retries a rejected wallet transaction without uploading the file again', async () => {
  useInjectedWallet([firstAccount]);
  const transaction = { wait: jest.fn().mockResolvedValue({ status: 1 }) };
  const contract = {
    addFile: jest.fn()
      .mockRejectedValueOnce(new Error('Wallet rejected the transaction.'))
      .mockResolvedValueOnce(transaction),
  };
  loadContract.mockResolvedValue(contract);
  readUserFiles.mockResolvedValue({ files: [], canWrite: true });
  uploadFileToPinata.mockResolvedValue('QmExample');
  render(<App />);
  const file = new File(['hello'], 'example.txt', { type: 'text/plain' });

  fireEvent.change(await screen.findByLabelText('Select file'), { target: { files: [file] } });
  fireEvent.change(screen.getByLabelText('Pinata signed upload URL'), {
    target: { value: 'https://uploads.pinata.cloud/v3/files?signature=example' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Upload File' }));
  const retry = await screen.findByRole('button', { name: 'Save File Record' });
  await waitFor(() => expect(retry).toBeEnabled());
  fireEvent.click(retry);

  await waitFor(() => expect(readUserFiles).toHaveBeenCalledTimes(2));
  expect(uploadFileToPinata).toHaveBeenCalledTimes(1);
  expect(contract.addFile).toHaveBeenNthCalledWith(2, 'example.txt', 'QmExample', 'Toronto');
  expect(transaction.wait).toHaveBeenCalledTimes(1);
});
