import React from 'react';
import { Button, Input, Select, DatePicker, Space } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import FileUpload from './FileUpload';

const { RangePicker } = DatePicker;

//const FileManager = ({ handleFileUpload }) => {
const FileManager = () => { 
  // 这里的功能逻辑我删掉了，全部集中在FileUpload中实现了，后面在渲染模块直接调用FileUpload
  // const handleFileSelect = (event) => {
  //   const file = event.target.files[0];
  //   if (file) {
  //     handleFileUpload(file);
  //   }
  // };

  // 暂时缺少FileList的展示和FileAction的操作
  return (
    <div style={{ padding: '16px' }}>
      <Space style={{ marginBottom: '16px' }} align="center">
        <Input.Search
          placeholder="Search files..."
          allowClear
          style={{ width: 200 }}
        />
        <Select placeholder="File Type" style={{ width: 120 }}>
          <Select.Option value="pdf">PDF</Select.Option>
          <Select.Option value="doc">DOC</Select.Option>
          <Select.Option value="img">Image</Select.Option>
        </Select>
        <RangePicker />
      </Space>
      <FileUpload />
    </div>
    //   { <div>
    //     <Button
    //       type="primary"
    //       icon={<UploadOutlined />}
    //       style={{ marginRight: '8px' }}
    //     >
    //       Upload File
    //     </Button>
    //     <input
    //       type="file"
    //       style={{ display: 'none' }}
    //       id="fileInput"
    //       onChange={handleFileSelect}
    //     />
    //   </div>
    // } 
  );
};

export default FileManager;
