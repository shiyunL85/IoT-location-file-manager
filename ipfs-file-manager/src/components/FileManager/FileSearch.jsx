import React, { useState } from 'react';
import { Button, DatePicker, Input, Select, Space } from 'antd';

export default function FileSearch({ onFilter }) {
  const [searchType, setSearchType] = useState('fileName');
  const [keyword, setKeyword] = useState('');
  const [dates, setDates] = useState(null);

  function applyFilter() {
    onFilter({
      searchType,
      keyword: keyword.trim().toLowerCase(),
      start: dates?.[0]?.startOf('day').valueOf() ?? -Infinity,
      end: dates?.[1]?.endOf('day').valueOf() ?? Infinity,
    });
  }

  return (
    <Space wrap style={{ marginBottom: 16 }}>
      <Select
        aria-label="Search field"
        value={searchType}
        onChange={setSearchType}
        options={[
          { value: 'fileName', label: 'File Name' },
          { value: 'city', label: 'City' },
        ]}
      />
      <Input
        aria-label="Search keyword"
        placeholder={searchType === 'fileName' ? 'Search by file name' : 'Search by city'}
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
        onPressEnter={applyFilter}
        allowClear
      />
      <DatePicker.RangePicker value={dates} onChange={setDates} />
      <Button type="primary" onClick={applyFilter}>Filter</Button>
    </Space>
  );
}
