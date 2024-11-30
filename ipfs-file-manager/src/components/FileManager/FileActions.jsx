import React from 'react';
import { Button, Space, message } from 'antd';
import { DownloadOutlined, DeleteOutlined } from '@ant-design/icons';
//import downloadFile from '../../../../backend/uploadFile';
import PropTypes from 'prop-types';

const FileActions = ({ file }) => {
  // FileActions.propTypes = {
  //   file: PropTypes.shape({
  //     name: PropTypes.string.isRequired,
  //     cid: PropTypes.string.isRequired,
  //   }).isRequired,
  // };
  
  const handleDownload = () => {
    //downloadFile(file.cid);
  };

  const handleDelete = () => {
    try {
      //deleteFile(file.cid);
      message.success(`${file.name} deleted successfully.`);
    } catch (error) {
      message.error(`Failed to delete ${file.name}: ${error.message}`);
    }
  };

  return (
    <Space>
      {/* Download Button with custom color */}
      <Tooltip title="Download File">
        <Button
          icon={<DownloadOutlined />}
          onClick={handleDownload}
          style={{
            backgroundColor: "#4CAF50", // 自定义背景色 (绿色)
            borderColor: "#4CAF50", // 边框颜色
            color: "white", // 字体颜色
          }}
        >
          Download
        </Button>
      </Tooltip>
  
      {/* Delete Button with custom color */}
      <Tooltip title="Delete File">
        <Button
          icon={<DeleteOutlined />}
          onClick={handleDelete}
          style={{
            backgroundColor: "#F44336", // 自定义背景色 (红色)
            borderColor: "#F44336", // 边框颜色
            color: "white", // 字体颜色
          }}
        >
          Delete
        </Button>
      </Tooltip>
    </Space>
  );
}; 

export default FileActions;