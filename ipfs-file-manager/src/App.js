import React, { useState, useEffect } from 'react';
import { ConfigProvider, message } from 'antd';
import MainLayout from './components/Layout/MainLayout.jsx';
import FileManager from './components/FileManager/FileManager.jsx';
import { checkUserLoggedIn, connectWithMetaMask } from './services/auth';
import { getLocation } from './services/location';
//*********************************************测试**********************************************
import { FilesProvider } from './components/FileManager/FileUpload';
//以及下方的FileProvider
//*********************************************测试**********************************************

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userAddress, setUserAddress] = useState('');
  const [userLocation, setUserLocation] = useState('');

  useEffect(() => {
    const initializeApp = async () => {
      try {
        const loggedIn = await checkUserLoggedIn();
        if (loggedIn) {
          const address = localStorage.getItem('userAddress');
          setUserAddress(address);
          setIsLoggedIn(true);
        }

        const locationData = await getLocation();
        setUserLocation(locationData.city || 'Unknown Location');
      } catch (error) {
        console.error('Initialization failed:', error);
        message.error('Failed to initialize the app. Please refresh the page.');
      }
    };

    initializeApp();
  }, []);

  const handleFileUpload = async (file) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('city', userLocation);
      formData.append('userAddress', userAddress);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('File upload failed');
      }

      message.success('File successfully uploaded!');
    } catch (error) {
      console.error('File upload failed:', error);
      message.error('Failed to upload file. Please try again.');
    }
  };

  return (
    <ConfigProvider>
      <MainLayout>
        <FilesProvider>
          <FileManager handleFileUpload={handleFileUpload} />
        </FilesProvider>
      </MainLayout>
    </ConfigProvider>
  );
};

export default App;
