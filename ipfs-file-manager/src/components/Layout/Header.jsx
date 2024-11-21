// src/components/Layout/Header.jsx
import React, { useState, useEffect } from 'react';
import { Layout, Button, Space, Typography } from 'antd';
import { WalletOutlined } from '@ant-design/icons';
import { 
  connectWithMetaMask, 
  checkUserLoggedIn, 
  setupAccountListener 
} from '../../services/auth';

const { Header: AntHeader } = Layout;
const { Title } = Typography;

const Header = () => {
  // 状态管理
  const [isConnected, setIsConnected] = useState(false);
  const [userAddress, setUserAddress] = useState('');

  // 初始化检查登录状态和设置监听器
  useEffect(() => {
    const init = async () => {
      try {
        const isLoggedIn = await checkUserLoggedIn();
        if (isLoggedIn) {
          const address = localStorage.getItem('userAddress');
          setUserAddress(address);
          setIsConnected(true);
        }

        // 设置账户变更监听
        setupAccountListener((newAccount) => {
          if (newAccount) {
            setUserAddress(newAccount);
            setIsConnected(true);
          } else {
            setUserAddress('');
            setIsConnected(false);
          }
        });
      } catch (error) {
        console.error('Initialization error:', error);
      }
    };

    init();
  }, []);

  const handleConnect = async () => {
    try {
      const account = await connectWithMetaMask();
      if (account) {
        setUserAddress(account);
        setIsConnected(true);
      }
    } catch (error) {
      console.error('Connection error:', error);
    }
  };

  return (
    <AntHeader style={{ 
      background: '#fff', 
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      <Title level={3} style={{ margin: 0 }}>IPFS File Manager</Title>
      <Space>
        {isConnected ? (
          <Typography.Text style={{ marginRight: 16 }}>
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