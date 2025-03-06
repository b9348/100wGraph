import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, message, Card, Row, Col, Typography, Divider, Modal, Spin } from 'antd';
import SearchBar from '../../components/SearchBar'; // 根据实际路径调整

// import './GaseousPhase.scss'


const Homepage = () => {
  const [loading, setLoading] = useState(false);

  // 搜索处理函数
  const handleSearch = (keyword) => {
    setLoading(true);
    console.log('开始搜索:', keyword);
    // TODO: 这里添加实际搜索逻辑
    setTimeout(() => setLoading(false), 1000);
  };

  return (
    <div>
      <SearchBar onSearch={handleSearch} />
      车辆展示
    </div>
  );
};

export default Homepage;