import React from 'react';
import { List, Button } from 'antd';
import useFileManager from '../../hooks/useFileManager';
import FileActions from './FileActions';

const FileList = () => {
  const { files } = useFileManager();

  return (
    <List
      itemLayout="horizontal"
      dataSource={files}
      renderItem={(file) => (
        <List.Item key={file.cid} actions={[<FileActions key={file.cid} file={file} />]}>
          <List.Item.Meta
            title={file.name}
            description={`CID: ${file.cid}`}
          />
        </List.Item>
      )}
    />
  );
};

export default FileList;