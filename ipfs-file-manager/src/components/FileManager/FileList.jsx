import React from 'react';
import { List, Button, Card } from 'antd';
import useFileManager from '../../hooks/useFileManager';
import FileActions from './FileActions';

const FileList = () => {
  const { files } = useFileManager();

  // 将文件按城市进行分组
  const filesByCity = files.reduce((acc, file) => {
    const city = file.city || 'Unknown City';
    if (!acc[city]) {
      acc[city] = [];
    }
    acc[city].push(file);
    return acc;
  }, {});

  return (
    <div>
      {Object.keys(filesByCity).map((city) => (
        <Card key={city} title={city} style={{ marginBottom: '16px' }}>
          <List
            itemLayout="horizontal"
            dataSource={filesByCity[city]}
            renderItem={(file) => (
              <List.Item key={file.cid} actions={[<FileActions key={file.cid} file={file} />]}>
                <List.Item.Meta
                  title={file.name}
                  description={`CID: ${file.cid} | Size: ${(file.size / (1024 * 1024)).toFixed(2)} MB | Upload Time: ${file.uploadTime}`}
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