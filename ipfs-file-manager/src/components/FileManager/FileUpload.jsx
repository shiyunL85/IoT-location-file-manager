import React, {useState} from 'react';
//*****************************************************测试引入*****************************************************
//import React, { useState, createContext, useContext } from 'react';
//*****************************************************测试引入*****************************************************
import { Upload, Button, message, Space} from 'antd';
import { LoadingOutlined, UploadOutlined, DeleteOutlined } from '@ant-design/icons';
import uploadFileToPinata from '../../backend/uploadFile';
import { getLocation }from '../../services/location';
import useFileManager  from '../../hooks/useFileManager';
import { ethers } from 'ethers';

//******************************************************测试样例************************************
// export const FilesContext = createContext();

// export const FilesProvider = ({ children }) => {
//   const [filesData, setFilesData] = useState([
//     {
//       city: 'vancouver',
//       files: [
//         {
//           file_cid: 'file1_cid',
//           file_name: 'file1_name',
//           file_time: 'file1_timestamp'
//         },
//         {
//           file_cid: 'file2_cid',
//           file_name: 'file2_name',
//           file_time: 'file2_timestamp'
//         }
//       ]
//     },
//     {
//       city: 'victoria',
//       files: [
//         {
//           file_cid: 'file3_cid',
//           file_name: 'file3_name',
//           file_time: 'file3_timestamp'
//         }
//       ]
//     }
//   ]);

//   return (
//     <FilesContext.Provider value={{ filesData, setFilesData }}>
//       {children}
//     </FilesContext.Provider>
//   );
// };
//******************************************************测试样例******************************************************

const contractAddress = 'YOUR_CONTRACT_ADDRESS_HERE';

const FileUpload = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadTimestamp, setUploadTimestamp] = useState(null);
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  //******************************************************测试脚本******************************************************
  // const { filesData, setFilesData } = useContext(FilesContext);
  //******************************************************测试脚本******************************************************

  //const { addFile } = useFileManager();
  const handleFileUpload = async () => {
    if (!selectedFile) {
      message.warning('No file selected for upload.');
      return;
    }
    try {
      // replace with correct path
      const response = await fetch('/abis/FileStorage.abi');
      if (!response.ok) {
        throw new Error('Failed to fetch ABI');
      }
      const abi = await response.json();
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      // 使用 ABI 和合约地址实例化合约
      const fileManageContract = new ethers.Contract(contractAddress, abi, signer);

      //location
      setIsGettingLocation(true);
      const { cityName } = await getLocation();
      setIsGettingLocation(false);
      if (!cityName || cityName === 'Unknown') {
        message.error('Failed to get location. Please try again.');
        return;
      }

      //timestamp
      const timestamp = new Date().toISOString();
      setUploadTimestamp(timestamp);

      //upload file to IPFS (result 是什么)
      const result = await uploadFileToPinata(selectedFile);

      //transfer information to Ethers
      const file = await fileManageContract.addFile();

      //**************************************************测试********************************************************
      // const newFile = {
      //   file_cid: 'test_cid', // 假设 cid 为测试值
      //   file_name: selectedFile.name,
      //   file_time: timestamp
      // };

      // const updatedFilesData = [...filesData];
      // const cityIndex = updatedFilesData.findIndex((item) => item.city === cityName);
      // if (cityIndex !== -1) {
      //   updatedFilesData[cityIndex].files.push(newFile);
      // } else {
      //   updatedFilesData.push({ city: cityName, files: [newFile] });
      // }
      // setFilesData(updatedFilesData);
      //**************************************************测试********************************************************

      message.success(`${selectedFile.name} uploaded successfully!`);
      setUploadTimestamp(null);
      setSelectedFile(null);
    } catch (error) {
      message.error(`Upload failed: ${error.message}`);
    }
  };

  const handleFileSelect = ({ file }) => {
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleFileDrop = (event) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleCancel = () => {
    setSelectedFile(null);
    setUploadTimestamp(null);
  };

  const openFileDialog = () => {
    document.getElementById('fileInput').click();
  };

  return (
    <div>
      <div
        onDrop={handleFileDrop}
        onDragOver={(e) => e.preventDefault()}
        style={{
          border: '2px dashed #d9d9d9',
          borderRadius: '4px',
          padding: '20px',
          textAlign: 'center',
          marginBottom: '16px',
        }}
      >
        Drag and drop files here or
        <Button type="link" onClick={openFileDialog}>Select File</Button>
      </div>
      <input
        type="file"
        style={{ display: 'none' }}
        id="fileInput"
        onChange={(event) => handleFileSelect({ file: event.target.files[0] })}
      />
      {selectedFile && (
        <div style={{ marginBottom: '16px' }}>
          <Space>
            <span>{`Selected File: ${selectedFile.name}`}</span>
            <Button icon={<DeleteOutlined />} type="danger" onClick={handleCancel}>Cancel</Button>
          </Space>
        </div>
      )}
      <Button
        type="primary"
        icon={isGettingLocation ? <LoadingOutlined /> : <UploadOutlined />}
        style={{ marginRight: '8px' }}
        onClick={handleFileUpload}
        disabled={!selectedFile}
      >
        {isGettingLocation ? 'Getting Location...' : 'Upload File'}
      </Button>
    </div>
  );
};

export default FileUpload;

//
// const FileUpload = () => {
//   //
//   //const { addFileToIPFS } = useIPFS();
//   //const {addFile} = useFileManager();

//   const handleFileUpload = async ({ file }) => {
//     // try {
//     // location, name, 
//     //   const result = await addFileToIPFS(file);
//     //   addFile({ name: file.name, cid: result.cid });
//     //   message.success(`${file.name} uploaded successfully! Hash: ${result.cid}`);
//     // } catch (error) {
//     //   message.error(`Upload failed: ${error.message}`);
//     // }
//     return true;
//   };


//   const handleFileSelect = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       handleFileUpload(file);
//     }
//   };

//   const openFileDialog = () => {
//     document.getElementById('fileInput').click();
//   };

//   return (
//     <div>
//       <Button
//         type="primary"
//         icon={<UploadOutlined />}
//         style={{ marginRight: '8px' }}
//         onClick={openFileDialog}
//       >
//         Upload File
//       </Button>
//       <input
//         type="file"
//         style={{ display: 'none' }}
//         id="fileInput"
//         onChange={handleFileSelect}
//       />
//     </div>
//   );
// }