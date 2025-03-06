// src/components/SearchBar/SearchBar.jsx
import { Input, Button, Row, Col } from 'antd';
import { useState } from 'react';
import './SearchBar.scss';

const SearchBar = ({ onSearch }) => {
  const [searchText, setSearchText] = useState('');

  const handleSearch = () => {
    onSearch?.(searchText);
  };

  return (
    <div className="search-bar-container">
      <Row gutter={16} align="middle">
        <Col flex="auto">
          <Input
            placeholder="请输入车辆名称或编号"
            allowClear
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onPressEnter={handleSearch}
          />
        </Col>
        <Col>
          <Button type="primary" onClick={handleSearch}>
            搜索
          </Button>
        </Col>
      </Row>
    </div>
  );
};

export default SearchBar;