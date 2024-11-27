import React, { useEffect, useState } from 'react';
//*********************************************测试**********************************************
// import React, { useEffect, useState, useContext } from 'react';
// import { FilesContext } from './FileUpload';
// import { FilesProvider } from './FileUpload';
//*********************************************测试**********************************************
import { List, Button, Card } from 'antd';
//import useFileManager from '../../hooks/useFileManager';
import FileActions from './FileActions';
import FileSearch from './FileSearch';
import { loadContract, getUserAddress } from '../../services/ethservice';
import dayjs from 'dayjs';

const FileList = ({}) => {
  const [filesByCity, setFilesByCity] = useState({});
  const [filesInfo, setFilesInfo] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [startDate, setStartDate] = useState(null);
  const [searchType, setSearchType] = useState('filename');
  const [endDate, setEndDate] = useState(null);
  
  //*********************************************测试**********************************************
  //const { filesData } = useContext(FilesContext);
  //*********************************************测试**********************************************

    
  useEffect(() => {
    const fetchContractData = async () => {
      try {
        const contract = await loadContract(); // 实例化合约
        // const userAddress = await contract.signer.getAddress(); // 获取用户地址
        //测试是否连接到metamask
        if (window.ethereum) {
          const isConnected = window.ethereum.isConnected();
          console.log(`MetaMask is connected: ${isConnected}`);
      } else {
          console.error('MetaMask is not installed.');
      }
            // **2. 获取用户的所有文件信息**
        console.log('Fetching user files...');
        const [names, timestamps, cids, locations] = await contract.getUserFiles();

        const files = names.map((name, index) => ({
            index: index,
            fileName: name,
            cid: cids[index],
            uploadDate: new Date(Number(timestamps[index]) * 1000).toISOString(), // 转换时间戳
            city: locations[index],
        }));
      //   const files = names.map((name, index) => ({
      //     name,
      //     cid: cids[index],
      //     uploadDate: new Date(Number(timestamps[index]) * 1000).toISOString(), // 转换时间戳
      //     location: locations[index],
      // }));
        setFilesInfo(files);
        console.log('User files:', files);

      } catch (error) {
        console.error('Error loading contract:', error);
      }
    };

    fetchContractData();
  }, []);

  useEffect(() => {
    
    // 处理 JSON 文件中的数据，按城市进行分组
    if (Array.isArray(filesInfo) && filesInfo.length > 0) {
      // 处理 Files 数据，按城市进行分组
      const groupedFiles = filesInfo.reduce((acc, file) => {
        const city = file.city || 'Unknown City';
        if (!acc[city]) {
          acc[city] = [];
        }
        acc[city].push(file);
        return acc;
      }, {});
      setFilesByCity(groupedFiles);
    }
  //*********************************************测试**********************************************
  //}, [filesData]);
  //*********************************************测试**********************************************
  }, [filesInfo]);

  const handleFilter = () => {
    const filteredFiles = filesInfo.reduce((acc, file) => {
      let matchesKeyword = true;

      if (searchKeyword) {
        if (searchType === 'fileName') {
          matchesKeyword = file.fileName.toLowerCase().includes(searchKeyword.toLowerCase());
        } else if (searchType === 'city') {
          matchesKeyword = file.city.toLowerCase().includes(searchKeyword.toLowerCase());
        }
      }

      const fileDate = new Date(file.uploadDate);
      const matchesDate =
        (!startDate || fileDate >= new Date(startDate)) && (!endDate || fileDate <= new Date(endDate));

      if (matchesKeyword && matchesDate) {
        const city = file.city || 'Unknown City';
        if (!acc[city]) {
          acc[city] = [];
        }
        acc[city].push(file);
      }
      return acc;
    }, {});
    setFilesByCity(filteredFiles);
  };


  return (
    <div>
    <FileSearch
        searchKeyword={searchKeyword}
        setSearchKeyword={setSearchKeyword}
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
        handleFilter={handleFilter}
        searchType={searchType}
        setSearchType={setSearchType}
      />
      {Object.keys(filesByCity).map((city) => (
        <Card key={city} title={city} style={{ marginBottom: '16px' }}>
          <List
            itemLayout="horizontal"
            dataSource={filesByCity[city]}
            renderItem={(file) => (
              <List.Item key={file.cid} actions={[<FileActions key={file.cid} file={file} />]}>
                <List.Item.Meta
                  title={file.fileName}
                  description={`Upload Time: ${dayjs(file.uploadDate).format('YYYY-MM-DD')}`}
                />
              </List.Item>
            )}
          />
        </Card>
      ))}
    </div>
  );
};

export default FileList;


// API FileList
// const FileList = () => {
//   const { files } = useFileManager();

//   // 将文件按城市进行分组
//   const filesByCity = files.reduce((acc, file) => {
//     const city = file.city || 'Unknown City';
//     if (!acc[city]) {
//       acc[city] = [];
//     }
//     acc[city].push(file);
//     return acc;
//   }, {});

//   return (
//     <div>
//       {Object.keys(filesByCity).map((city) => (
//         <Card key={city} title={city} style={{ marginBottom: '16px' }}>
//           <List
//             itemLayout="horizontal"
//             dataSource={filesByCity[city]}
//             renderItem={(file) => (
//               <List.Item key={file.cid} actions={[<FileActions key={file.cid} file={file} />]}>
//                 <List.Item.Meta
//                   title={file.name}
//                   description={`CID: ${file.cid} | Size: ${(file.size / (1024 * 1024)).toFixed(2)} MB | Upload Time: ${file.uploadTime}`}
//                 />
//               </List.Item>
//             )}
//           />
//         </Card>
//       ))}
//     </div>
//   );
// };

// export default FileList;


// Origin FileList
// const FileList = () => {
//   const { files } = useFileManager();

//   return (
//     <List
//       itemLayout="horizontal"
//       dataSource={files}
//       renderItem={(file) => (
//         <List.Item key={file.cid} actions={[<nsFileActio key={file.cid} file={file} />]}>
//           <List.Item.Meta
//             title={file.name}
//             description={`CID: ${file.cid}`}
//           />
//         </List.Item>
//       )}
//     />
//   );
// };

// export default FileList;g