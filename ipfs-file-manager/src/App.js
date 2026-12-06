import React from 'react';
import { App as AntApp, ConfigProvider } from 'antd';
import MainLayout from './components/Layout/MainLayout';
import FileManager from './components/FileManager/FileManager';
import useWallet from './hooks/useWallet';

function Drive() {
  const { wallet, connect, disconnect } = useWallet();

  return (
    <MainLayout wallet={wallet} onConnect={connect} onDisconnect={disconnect}>
      <FileManager key={wallet ? `${wallet.chainId}:${wallet.account}` : 'disconnected'} wallet={wallet} />
    </MainLayout>
  );
}

export default function App() {
  return (
    <ConfigProvider>
      <AntApp>
        <Drive />
      </AntApp>
    </ConfigProvider>
  );
}
