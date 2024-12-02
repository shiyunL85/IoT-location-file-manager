import React, { useState, useEffect } from 'react';
import { Layout, Button, Space, Typography, message } from 'antd';
import { WalletOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { connectWithMetaMask, checkUserLoggedIn, setupAccountListener } from '../../services/auth';
import { getLocation } from '../../services/location';

const { Header: AntHeader } = Layout;
const { Title } = Typography;

const Header = () => {
  // State management
  const [isConnected, setIsConnected] = useState(false);
  const [userAddress, setUserAddress] = useState('');
  const [location, setLocation] = useState({ cityName: '', source: '' });

  // Initialize on page load
  useEffect(() => {
    const init = async () => {
      try {
        const isLoggedIn = await checkUserLoggedIn();
        if (isLoggedIn) {
          const address = localStorage.getItem('userAddress');
          setUserAddress(address);
          setIsConnected(true);
        }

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

        // Notify backend
        try {
          const response = await fetch('http://localhost:5000/auth/connect', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ address: account }),
          });

          if (!response.ok) {
            throw new Error(`Backend error: ${response.statusText}`);
          }
        } catch (error) {
          console.error('Error notifying backend:', error);
          message.warning('Login successful, but backend connection failed. Please try again later.', 3);
        }
      }
    } catch (error) {
      console.error('Connection error:', error);
      message.error('An error occurred while connecting to MetaMask. Please try again.', 3);
    }
  };

  const handleGetLocation = async () => {
    try {
      const locationInfo = await getLocation(false);
      setLocation(locationInfo);
      
      switch (locationInfo.source) {
        case 'geolocation':
          message.success(`Location detected: ${locationInfo.cityName}`);
          break;
        case 'manual':
          message.info(`Location set manually: ${locationInfo.cityName}`);
          break;
        case 'cache':
          message.info(`Using cached location: ${locationInfo.cityName}`);
          break;
        default:
          message.warning('Could not determine location');
      }
    } catch (error) {
      console.error('Error fetching location:', error);
      message.error('Failed to get location');
      setLocation({ cityName: 'Unknown', source: 'error' });
    }
  };

  return (
    <AntHeader
      style={{
        background: '#fff',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <Title level={3} style={{ margin: 0 }}>
      GeoChainDrive - Your Files, Your Location, Your Chain!
      </Title>
      <Space>
        <Button 
          type="default" 
          icon={<EnvironmentOutlined />} 
          onClick={handleGetLocation}
        >
          Get Location
        </Button>
        {location.cityName && (
          <Typography.Text style={{ marginRight: 16 }}>
            Location: {location.cityName}
            {location.source !== 'default' && (
              <span style={{ fontSize: '12px', color: '#888', marginLeft: '4px' }}>
                ({location.source})
              </span>
            )}
          </Typography.Text>
        )}
        {isConnected ? (
          <Typography.Text style={{ marginRight: 16 }}>
            Address: {`${userAddress.slice(0, 6)}...${userAddress.slice(-4)}`}
          </Typography.Text>
        ) : (
          <Button type="primary" icon={<WalletOutlined />} onClick={handleConnect}>
            Connect MetaMask
          </Button>
        )}
      </Space>
    </AntHeader>
  );
};

export default Header;