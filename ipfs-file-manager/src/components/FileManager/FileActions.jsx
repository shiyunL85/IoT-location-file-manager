import React from 'react';
import { Button, Space, message } from 'antd';
import { DownloadOutlined, DeleteOutlined } from '@ant-design/icons';
import { getUserAddress, loadContract } from '../../services/ethservice';
import downloadFileInBrowser from '../../backend/downloadFile';
import PropTypes from 'prop-types';

const FileActions = ({ file }) => {
  
  const handleDownload = async() => {
    try {
      //const contract = await loadContract();
      //这里改成下载函数以及对应参数
      await downloadFileInBrowser(file.cid);
      message.success(`${file.fileName} downloaded successfully.`);
    } catch (error) {
      message.error(`Failed to download ${file.fileName}: ${error.message}`);
    }
  };

  const handleDelete = async () => {
    try {
      const contract = await loadContract();
      const removeTx = await contract.removeFile(file.index);
      await removeTx.wait();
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