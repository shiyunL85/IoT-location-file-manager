import React, {useState} from 'react';
import { Upload, Button, message, Space} from 'antd';
import { UploadOutlined, DeleteOutlined } from '@ant-design/icons';
import uploadFile from '../../hooks/backend/uploadFile';
import useFileManager  from '../../hooks/useFileManager';

const FileUpload = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadTimestamp, setUploadTimestamp] = useState(null);

  //const { addFile } = useFileManager();

  const handleFileUpload = async () => {
    if (!selectedFile) {
      message.warning('No file selected for upload.');
      return;
    }
    try {
      const timestamp = new Date().toISOString();
      setUploadTimestamp(timestamp);
      //暂时先这么写，uploadFile可能需要更改，因为File对象中其实没有本地path
      const result = await uploadFile(selectedFile.path);
      // addFile({city: vancouver, file: { name: selectedFile.name, cid: result.cid, uploadTimestamp: timestamp }});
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
        icon={<UploadOutlined />}
        style={{ marginRight: '8px' }}
        onClick={handleFileUpload}
        disabled={!selectedFile}
      >
        Upload File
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