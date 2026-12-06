import React, { useState } from 'react';
import { App, Button, Layout, Space, Typography } from 'antd';
import { EnvironmentOutlined, WalletOutlined } from '@ant-design/icons';
import { clearLocationCache, getLocation } from '../../services/location';

const { Header: AntHeader } = Layout;
const { Text, Title } = Typography;

export default function Header({ wallet, onConnect, onDisconnect }) {
  const { message } = App.useApp();
  const [connecting, setConnecting] = useState(false);
  const [gettingLocation, setGettingLocation] = useState(false);
  const [city, setCity] = useState('');

  async function handleConnect() {
    setConnecting(true);
    try {
      await onConnect();
    } catch (error) {
      if (error.code === 4001) {
        message.warning('Wallet connection was canceled.');
      } else {
        message.error(error.message || 'Unable to connect to MetaMask.');
      }
    } finally {
      setConnecting(false);
    }
  }

  async function handleGetLocation() {
    setGettingLocation(true);
    try {
      const { cityName, source } = await getLocation(false);
      setCity(source === 'default' ? '' : cityName);
      if (source === 'default') message.warning('Could not determine your city.');
    } catch (error) {
      message.error(error.message || 'Could not determine your city.');
    } finally {
      setGettingLocation(false);
    }
  }

  function handleDisconnect() {
    clearLocationCache();
    setCity('');
    onDisconnect();
  }

  return (
    <AntHeader style={{ background: '#fff', height: 'auto', padding: '12px 24px' }}>
      <Space wrap style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Title level={3} style={{ margin: 0 }}>GeoChainDrive</Title>
        <Space wrap>
          <Button icon={<EnvironmentOutlined aria-hidden="true" />} loading={gettingLocation} onClick={handleGetLocation}>
            Get Location
          </Button>
          {city && <Text>Location: {city}</Text>}
          {wallet ? (
            <>
              <Text title={wallet.account}>{wallet.account.slice(0, 6)}…{wallet.account.slice(-4)}</Text>
              <Button disabled={gettingLocation} onClick={handleDisconnect}>Clear Cache &amp; Disconnect</Button>
            </>
          ) : (
            <Button type="primary" icon={<WalletOutlined aria-hidden="true" />} loading={connecting} onClick={handleConnect}>
              Connect MetaMask
            </Button>
          )}
        </Space>
      </Space>
    </AntHeader>
  );
}
