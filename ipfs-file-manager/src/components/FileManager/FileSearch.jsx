import React from 'react';
import { Button, Input, Space, Select, DatePicker } from 'antd';
import dayjs from 'dayjs'
import { SearchOutlined } from '@ant-design/icons';

const { Search } = Input;
const { RangePicker } = DatePicker;

const FileSearch = ({
  searchKeyword,
  setSearchKeyword,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  handleFilter,
}) => {
  return (
    <Space style={{ marginBottom: '16px' }} align="center">
      <Input.Search
        placeholder="Search files..."
        value={searchKeyword}
        onChange={(e) => setSearchKeyword(e.target.value)}
        allowClear
        style={{ width: 200 }}
      />
      <RangePicker
        value={[startDate ? dayjs(startDate) : null, endDate ? dayjs(endDate) : null]}
        onChange={(dates) => {
          setStartDate(dates ? dates[0] : null);
          setEndDate(dates ? dates[1] : null);
        }}
      />
      <Button type="primary" onClick={handleFilter}>
        Filter
      </Button>
    </Space>
  );
};

export default FileSearch;

// const FileSearch = () => {
//   return (
//     <div className="mb-6">
//       <Space style={{ marginBottom: '16px' }} align="center">
//         <Input.Search
//           placeholder="Search files..."
//           allowClear
//           style={{ width: 200 }}
//         />
//         <Select placeholder="File Type" style={{ width: 120 }}>
//           <Select.Option value="pdf">PDF</Select.Option>
//           <Select.Option value="doc">DOC</Select.Option>
//           <Select.Option value="img">Image</Select.Option>
//         </Select>
//         <RangePicker />
//       </Space>
//     </div>
//   );
// };

// export default FileSearch;