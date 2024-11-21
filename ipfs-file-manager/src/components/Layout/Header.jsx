// src/components/Layout/Header.jsx
import React from 'react';
import { Layout, Button, Space, Typography } from 'antd';
import { WalletOutlined } from '@ant-design/icons';

const { Header: AntHeader } = Layout;
const { Title } = Typography;

const Header = () => {
  // MetaMask连接状态（后续会通过hooks管理）
  const isConnected = false;
  const userAddress = '';

  const handleConnect = () => {
    // MetaMask连接逻辑（后续实现）
    console.log('Connecting to MetaMask...');
  };

  return (
    <AntHeader className="bg-white px-6 flex items-center justify-between">
      <Title level={3} className="m-0">IPFS File Manager</Title>
      <Space>
        {isConnected ? (
          <Typography.Text className="mr-4">
            {`${userAddress.slice(0, 6)}...${userAddress.slice(-4)}`}
          </Typography.Text>
        ) : (
          <Button 
            type="primary"
            icon={<WalletOutlined />}
            onClick={handleConnect}
          >
            Connect MetaMask
          </Button>
        )}
      </Space>
    </AntHeader>
  );
};

export default Header;