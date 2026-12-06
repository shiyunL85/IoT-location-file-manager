import React from 'react';
import { Alert, Button, Spin } from 'antd';
import FileUpload from './FileUpload';
import FileList from './FileList';
import useFileManager from '../../hooks/useFileManager';
import { verifyWallet, waitForFileTransaction } from '../../services/ethservice';

const FileManager = ({ wallet }) => {
  const { files, contract, canWrite, error, loading, refresh } = useFileManager(wallet);

  async function removeFile(id) {
    try {
      await verifyWallet(wallet);
      const transaction = await contract.removeFileById(id);
      await waitForFileTransaction(transaction);
    } finally {
      refresh();
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        backgroundColor: '#f9f9f9',
        backgroundImage: `url("${process.env.PUBLIC_URL}/background.jpg")`,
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
        <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#333' }}>
          Files
        </h2>
        {!wallet && <Alert type="info" message="Connect MetaMask to view and manage your files." />}
        {error && (
          <Alert
            type="error"
            message={error}
            action={<Button size="small" onClick={refresh} loading={loading}>Retry</Button>}
          />
        )}
        <Spin spinning={loading}>
          {contract && !canWrite && (
            <Alert type="info" message="This deployment supports viewing and downloading only." />
          )}
          {canWrite && (
            <FileUpload contract={contract} wallet={wallet} disabled={loading || Boolean(error)} onChanged={refresh} />
          )}
          {contract && (
            <FileList files={files} loading={loading} onDelete={canWrite && !error ? removeFile : undefined} />
          )}
        </Spin>
      </div>
  
      {/* 右下角装饰图片 */}
      <img
        src={`${process.env.PUBLIC_URL}/chikawa.png`}
        alt=""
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
