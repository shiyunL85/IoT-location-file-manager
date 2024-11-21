import React from 'react';
import { Button, Space, message } from 'antd';
import { DownloadOutlined, DeleteOutlined } from '@ant-design/icons';
import useFileManager from '../../hooks/useFileManager';
import PropTypes from 'prop-types';

const FileActions = ({ file }) => {
  FileActions.propTypes = {
    file: PropTypes.shape({
      name: PropTypes.string.isRequired,
      cid: PropTypes.string.isRequired,
    }).isRequired,
  };
  const { removeFile } = useFileManager();

  const handleDownload = () => {
    window.open(`https://ipfs.io/ipfs/${file.cid}`, '_blank');
  };

  const handleDelete = () => {
    try {
      removeFile(file.cid);
      message.success(`${file.name} deleted successfully.`);
    } catch (error) {
      message.error(`Failed to delete ${file.name}: ${error.message}`);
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