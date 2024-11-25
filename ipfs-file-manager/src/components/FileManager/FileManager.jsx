import React from 'react';
//import { Button, Input, Select, DatePicker, Space } from 'antd';
//import { UploadOutlined } from '@ant-design/icons';
//import { Space, Input, Select, DatePicker } from 'antd';
import FileUpload from './FileUpload';
import FileList from './FileList';

//const { RangePicker } = DatePicker;
//const FileManager = ({ handleFileUpload }) => {
const FileManager = () => { 
  return (
    <div style={{ padding: '16px' }}>
      <FileUpload/>
      <FileList />
    </div>
  );
};

export default FileManager;
