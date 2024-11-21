import React from 'react';
import { Upload, Button, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import useIPFS from '../../hooks/useIPFS';
import useFileManager  from '../../hooks/useFileManager';

const FileUpload = () => {
  //const { addFileToIPFS } = useIPFS();
  //const {addFile} = useFileManager();

  const handleUpload = async ({ file }) => {
    // try {
    //   const result = await addFileToIPFS(file);
    //   addFile({ name: file.name, cid: result.cid });
    //   message.success(`${file.name} uploaded successfully! Hash: ${result.cid}`);
    // } catch (error) {
    //   message.error(`Upload failed: ${error.message}`);
    // }
    return true;
  };

  return (
    <Upload customRequest={handleUpload} showUploadList={false}>
      <Button icon={<UploadOutlined />}>Upload File</Button>
    </Upload>
  );
};

export default FileUpload;