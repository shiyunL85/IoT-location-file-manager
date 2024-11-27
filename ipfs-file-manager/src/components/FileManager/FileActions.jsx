import React from 'react';
import { Button, Space, message } from 'antd';
import { DownloadOutlined, DeleteOutlined } from '@ant-design/icons';
import { getUserAddress, loadContract } from '../../services/ethservice';
import downloadFileInBrowser from '../../backend/downloadFile';
import PropTypes from 'prop-types';

const FileActions = ({ file }) => {
  
  const handleDownload = async() => {
    try {
      const contract = await loadContract();
      //这里改成下载函数以及对应参数
      //await contract.removeFile(file.cid);
      await downloadFileInBrowser(file.cid);

      message.success(`${file.fileName} deleted successfully.`);
    } catch (error) {
      message.error(`Failed to delete ${file.fileName}: ${error.message}`);
    }
  };

  const handleDelete = async () => {
    try {
      //deleteFile(file.cid);
      const contract = await loadContract();
      await contract.removeFile(file.index);
      message.success(`${file.fileName} deleted successfully.`);
    } catch (error) {
      message.error(`Failed to delete ${file.fileName}: ${error.message}`);
    }
  };

  return (
    <Space>
      <Button icon={<DownloadOutlined />} onClick={handleDownload}>
        Download
      </Button>
      <Button icon={<DeleteOutlined />} danger onClick={handleDelete}>
        Delete
      </Button>
    </Space>
  );
}; 

export default FileActions;