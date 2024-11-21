import React from 'react';
import { Layout } from 'antd';
import Header from './Header.jsx';

const { Content } = Layout;

const MainLayout = ({ children }) => {
  return (
    <Layout className="min-h-screen">
      <Header />
      <Content className="p-6 m-6 bg-white rounded-lg">
        {children}
      </Content>
    </Layout>
  );
};

export default MainLayout;