// MainLayout.jsx
import React from 'react';
import { Layout, Button, message } from 'antd';
import Header from './Header';
import { clearLocationCache } from '../../services/location';

const { Content } = Layout;

const MainLayout = ({ children }) => {
  const clearLocalStorage = () => {
    clearLocationCache(); // 清除位置缓存
    localStorage.removeItem('userAddress'); // 清除用户地址
    message.success('Cache cleared! Please refresh the page.');
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header />
      <Content
        style={{
          padding: 24,
          margin: 24,
          background: '#fff',
          borderRadius: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div style={{ marginBottom: 20 }}>
          <Button 
            onClick={clearLocalStorage} 
            type="primary"
            danger
          >
            Clear Cache & Logout
          </Button>
        </div>
        {children}
      </Content>
    </Layout>
  );
};

export default MainLayout;