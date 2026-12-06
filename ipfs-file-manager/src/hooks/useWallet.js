import { useCallback, useEffect, useRef, useState } from 'react';
import { connectWithMetaMask, readWallet } from '../services/auth';

export default function useWallet() {
  const [wallet, setWallet] = useState(null);
  const manuallyDisconnected = useRef(false);
  const revision = useRef(0);

  const refresh = useCallback(async () => {
    if (manuallyDisconnected.current) return;

    const request = ++revision.current;
    let next;
    try {
      next = await readWallet();
    } catch (error) {
      if (request === revision.current) setWallet(null);
      throw error;
    }
    if (request === revision.current) {
      setWallet((current) => (
        current?.account === next?.account && current?.chainId === next?.chainId
          ? current
          : next
      ));
    }
  }, []);

  useEffect(() => {
    const ethereum = window.ethereum;
    const update = () => refresh().catch(() => {});
    const invalidate = () => {
      revision.current++;
    };
    const disconnected = () => {
      invalidate();
      setWallet(null);
    };

    ethereum?.on('accountsChanged', update);
    ethereum?.on('chainChanged', update);
    ethereum?.on('connect', update);
    ethereum?.on('disconnect', disconnected);
    update();

    return () => {
      invalidate();
      ethereum?.removeListener('accountsChanged', update);
      ethereum?.removeListener('chainChanged', update);
      ethereum?.removeListener('connect', update);
      ethereum?.removeListener('disconnect', disconnected);
    };
  }, [refresh]);

  async function connect() {
    await connectWithMetaMask();
    manuallyDisconnected.current = false;
    await refresh();
  }

  function disconnect() {
    manuallyDisconnected.current = true;
    revision.current++;
    setWallet(null);
  }

  return { wallet, connect, disconnect };
}
