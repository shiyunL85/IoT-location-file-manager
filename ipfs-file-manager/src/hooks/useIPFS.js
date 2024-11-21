import { useState } from 'react';
// import { create } from 'ipfs-http-client';

const useIPFS = () => {
//   const [ipfs, setIpfs] = useState(null);

//   // 初始化 IPFS 客户端
//   if (!ipfs) {
//     const client = create({ host: 'ipfs.infura.io', port: 5001, protocol: 'https' });
//     setIpfs(client);
//   }

//   // 添加文件到 IPFS
//   const addFileToIPFS = async (file) => {
//     if (!ipfs) throw new Error('IPFS client is not initialized');
//     const added = await ipfs.add(file);
//     return added;
//   };

//   return {
//     addFileToIPFS,
//   };
};

export default useIPFS;