import React, { useState } from 'react';
import { App, Button, Space } from 'antd';
import { DownloadOutlined, DeleteOutlined } from '@ant-design/icons';
import { downloadFileInBrowser } from '../../services/ipfs';

export default function FileActions({ file, onDelete, disabled }) {
  const { message } = App.useApp();
  const [downloading, setDownloading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleDownload() {
    setDownloading(true);
    try {
      await downloadFileInBrowser(file.cid, file.fileName);
      message.success(`Download started for ${file.fileName}.`);
    } catch (error) {
      message.error(`Download failed for ${file.fileName}: ${error.message}`);
    } finally {
      setDownloading(false);
    }
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      await onDelete(file.id);
      message.success(`${file.fileName} removed from your list.`);
    } catch (error) {
      message.error(error.shortMessage || error.message || 'Could not remove the file record.');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <Space wrap>
      <Button icon={<DownloadOutlined aria-hidden="true" />} loading={downloading} onClick={handleDownload}>
        Download
      </Button>
      {onDelete && (
        <Button danger icon={<DeleteOutlined aria-hidden="true" />} loading={deleting} disabled={disabled} onClick={handleDelete}>
          Delete
        </Button>
      )}
    </Space>
  );
}
