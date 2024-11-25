import React, { useEffect, useState } from 'react';
//*********************************************测试**********************************************
// import React, { useEffect, useState, useContext } from 'react';
// import { FilesContext } from './FileUpload';
// import { FilesProvider } from './FileUpload';
//*********************************************测试**********************************************
import { List, Button, Card } from 'antd';
//import useFileManager from '../../hooks/useFileManager';
import filesData from '../../hooks/test/sampleFileList.json'
import FileActions from './FileActions';
import FileSearch from './FileSearch';

//test FileList
const FileList = () => {
  const [filesByCity, setFilesByCity] = useState({});
  const [searchKeyword, setSearchKeyword] = useState('');
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  //*********************************************测试**********************************************
  //const { filesData } = useContext(FilesContext);
  //*********************************************测试**********************************************



  // 看返回的文件是什么结构的
  useEffect(() => {
    // 处理 JSON 文件中的数据，按城市进行分组
    const groupedFiles = filesData.reduce((acc, cityData) => {
      const city = cityData.city;
      const cityFiles = cityData.files;
      if (!acc[city]) {
        acc[city] = [];
      }
      acc[city] = acc[city].concat(cityFiles);
      return acc;
    }, {});
    setFilesByCity(groupedFiles);
  //*********************************************测试**********************************************
  //}, [filesData]);
  //*********************************************测试**********************************************
  }, []);

  const handleFilter = () => {
    const filteredFiles = filesData.reduce((acc, cityData) => {
      const city = cityData.city;
      const cityFiles = cityData.files.filter((file) => {
        const matchesKeyword = searchKeyword ? file.file_name.toLowerCase().includes(searchKeyword.toLowerCase()) : true;
        const fileDate = new Date(file.file_time);
        const matchesDate =
          (!startDate || fileDate >= new Date(startDate)) && (!endDate || fileDate <= new Date(endDate));
        return matchesKeyword && matchesDate;
      });
      if (cityFiles.length > 0) {
        acc[city] = cityFiles;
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
      />
      {Object.keys(filesByCity).map((city) => (
        <Card key={city} title={city} style={{ marginBottom: '16px' }}>
          <List
            itemLayout="horizontal"
            dataSource={filesByCity[city]}
            renderItem={(file) => (
              <List.Item key={file.file_cid} actions={[<FileActions key={file.file_cid} file={file} />]}>
                <List.Item.Meta
                  title={file.file_name}
                  description={`CID: ${file.file_cid} | Upload Time: ${file.file_time.split('T')[0]}`}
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