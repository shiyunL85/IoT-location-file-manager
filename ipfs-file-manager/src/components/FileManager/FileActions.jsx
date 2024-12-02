import React from 'react';
import { Button, Space, message } from 'antd';
import { DownloadOutlined, DeleteOutlined } from '@ant-design/icons';
import { getUserAddress, loadContract } from '../../services/ethservice';
import downloadFileInBrowser from '../../backend/downloadFile';
// import Tooltip from '@mui/material/Tooltip';
import { Tooltip } from 'antd'
import PropTypes from 'prop-types';

const FileActions = ({ file }) => {
  
  const handleDownload = async() => {
    try {
      
      await downloadFileInBrowser(file.cid);
      // const blob = await downloadFileInBrowser(file.cid);
    
      // // 创建一个临时的 <a> 元素用于触发下载
      // const url = window.URL.createObjectURL(blob);
      // const link = document.createElement('a');
      // link.href = url;
      // link.setAttribute('download', `${file.fileName}`); // 文件名
      
      // // 触发点击事件
      // document.body.appendChild(link);
      // link.click();
  
      // // 移除临时元素
      // link.parentNode.removeChild(link);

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
    <Space size="middle" align="center">
      {/* Download Button with Tooltip */}
      <Tooltip title="Download the selected file">
        <Button
          type="primary"
          icon={<DownloadOutlined />}
          onClick={handleDownload}
          style={{ borderRadius: '5px' }}
        >
          Download
        </Button>
      </Tooltip>
  
      {/* Delete Button with Tooltip */}
      <Tooltip title="Delete the selected file">
        <Button
          danger
          icon={<DeleteOutlined />}
          onClick={handleDelete}
          style={{ borderRadius: '5px' }}
        >
          Delete
        </Button>
      </Tooltip>
    </Space>
  );
}; 

export default FileActions;