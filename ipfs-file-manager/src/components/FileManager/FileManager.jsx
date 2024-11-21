import React from 'react';
import { Card } from 'antd';
import FileSearch from './FileSearch.jsx';
import FileUpload from './FileUpload';
import FileList from './FileList';

const FileManager = () => {
  return (
    <Card className="w-full">
      <FileSearch />
      <FileUpload />
      <FileList />
    </Card>
  );
};

export default FileManager;