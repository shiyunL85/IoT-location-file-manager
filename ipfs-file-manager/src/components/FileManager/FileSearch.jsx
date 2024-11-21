import React from 'react';
import { Input, Space, Select } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const { Search } = Input;

const FileSearch = () => {
  return (
    <div className="mb-6">
      <Space className="w-full mb-4">
        <Search
          placeholder="Search files..."
          allowClear
          enterButton
          className="flex-1"
        />
      </Space>
      <Space>
        <Select
          placeholder="File Type"
          style={{ width: 120 }}
          options={[
            { value: 'all', label: 'All Types' },
            { value: 'image', label: 'Images' },
            { value: 'document', label: 'Documents' },
            { value: 'other', label: 'Others' },
          ]}
        />
        <Select
          placeholder="Date Range"
          style={{ width: 150 }}
          options={[
            { value: 'all', label: 'All Time' },
            { value: 'today', label: 'Today' },
            { value: 'week', label: 'This Week' },
            { value: 'month', label: 'This Month' },
          ]}
        />
      </Space>
    </div>
  );
};

export default FileSearch;