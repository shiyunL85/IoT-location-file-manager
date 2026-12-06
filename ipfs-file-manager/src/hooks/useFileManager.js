import { useEffect, useState } from 'react';
import { loadContract, readUserFiles } from '../services/ethservice';

export default function useFileManager(wallet) {
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!wallet) return;
    let active = true;

    async function load() {
      try {
        const contract = await loadContract(wallet);
        const data = await readUserFiles(contract);
        if (active) setResult({ ...data, contract, revision });
      } catch (error) {
        if (active) setResult((previous) => ({ ...previous, error: error.message, revision }));
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [wallet, revision]);

  return {
    files: result?.files ?? [],
    contract: result?.contract,
    canWrite: Boolean(result?.canWrite),
    error: result?.error,
    loading: Boolean(wallet) && result?.revision !== revision,
    refresh: () => setRevision((current) => current + 1),
  };
}
