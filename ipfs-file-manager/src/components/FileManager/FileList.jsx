import React, { useState } from 'react';
import { Card, Empty, List } from 'antd';
import dayjs from 'dayjs';
import FileActions from './FileActions';
import FileSearch from './FileSearch';

const initialFilter = { keyword: '', searchType: 'fileName', start: -Infinity, end: Infinity };

export default function FileList({ files, onDelete, loading }) {
  const [filter, setFilter] = useState(initialFilter);
  const groups = new Map();

  for (const file of files) {
    const city = file.city || 'Unknown City';
    const value = filter.searchType === 'city' ? city : file.fileName;
    if (!value.toLowerCase().includes(filter.keyword) ||
        file.uploadDate < filter.start ||
        file.uploadDate > filter.end) {
      continue;
    }
    if (!groups.has(city)) groups.set(city, []);
    groups.get(city).push(file);
  }

  return (
    <div>
      <FileSearch onFilter={setFilter} />
      {groups.size === 0 && !loading && <Empty description="No matching files" />}
      {Array.from(groups, ([city, cityFiles]) => (
        <Card key={city} title={city} style={{ marginBottom: 16 }}>
          <List
            itemLayout="horizontal"
            dataSource={cityFiles}
            rowKey="id"
            renderItem={(file) => (
              <List.Item
                actions={[<FileActions key={file.id} file={file} onDelete={onDelete} disabled={loading} />]}
              >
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
}
