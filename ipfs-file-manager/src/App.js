import React from 'react';
import { ConfigProvider } from 'antd';
import MainLayout from './components/Layout/MainLayout.jsx';
import FileManager from './components/FileManager/FileManager.jsx';

const App = () => {
  return (
    <ConfigProvider>
      <MainLayout>
        <FileManager />
      </MainLayout>
    </ConfigProvider>
  );
};

export default App;