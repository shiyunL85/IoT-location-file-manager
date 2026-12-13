import React from 'react';
import { Layout } from 'antd';
import Header from './Header';

const { Content } = Layout;

const MainLayout = ({ children, wallet, onConnect, onDisconnect }) => (
  <Layout style={{ minHeight: '100vh' }}>
    <Header wallet={wallet} onConnect={onConnect} onDisconnect={onDisconnect} />
    <Content
      style={{
        padding: 24,
        margin: 24,
        background: '#fff',
        borderRadius: 8,
      }}
    >
      {children}
    </Content>
  </Layout>
);

export default MainLayout;
