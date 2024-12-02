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
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        backgroundColor: '#f9f9f9',
        backgroundImage: 'url("/background.jpg")', // 本地背景图片，替换为 public 文件夹中的实际图片路径
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        minHeight: '100vh',
      }}
    >
      <div
        style={{
          width: '80%',
          maxWidth: '1000px',
          padding: '40px', // 调整内容内边距
          margin: '20px auto',
          backgroundColor: 'rgba(255, 255, 255, 0.9)', // 添加半透明效果
          borderRadius: '15px',
          fontSize: '18px',
          boxShadow: '0 6px 10px rgba(0, 0, 0, 0.15)', // 更柔和的阴影
        }}
      >
        {/* 文件上传和文件列表 */}
        <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#333' }}>
          Upload Your Files
        </h2>
        <FileUpload />
        <FileList />
      </div>
  
      {/* 右下角装饰图片 */}
      <img
        src="/chikawa.png" // 替换为 public 文件夹中的实际图片路径
        alt="Decoration"
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          width: '350px',
          height: '200px',
          opacity: 0.8,
          cursor: 'pointer',
          transition: 'transform 0.3s ease', // 添加平滑动画
        }}
        onMouseOver={(e) => (e.target.style.transform = 'scale(1.2)')} // 鼠标悬停放大效果
        onMouseOut={(e) => (e.target.style.transform = 'scale(1)')} // 恢复原大小
      />
    </div>
  );
};

export default FileManager;
