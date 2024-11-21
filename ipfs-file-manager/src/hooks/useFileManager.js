// src/hooks/useFileManager.js
import { useState } from 'react';

const useFileManager = () => {
  const [files, setFiles] = useState([]);

  // 添加文件到列表
  const addFile = (file) => {
    setFiles((prevFiles) => [...prevFiles, file]);
  };

  // 删除文件
  const removeFile = (cid) => {
    setFiles((prevFiles) => prevFiles.filter((file) => file.cid !== cid));
  };

  return {
    files,
    addFile,
    removeFile,
  };
};

export default useFileManager;