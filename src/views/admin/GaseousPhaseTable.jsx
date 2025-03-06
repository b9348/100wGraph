import { useState, useEffect, useMemo } from 'react';
import { Table } from 'antd';
import ReactECharts from 'echarts-for-react';
import mockData from './mock.json';

// 开发环境采样量控制
const SAMPLE_SIZE =  Infinity;

// CSV解析Worker（需单独创建src/workers/csvParser.worker.js）
let csvWorker;
if (typeof window !== 'undefined') {
  csvWorker = new Worker(new URL('../../workers/csvParser.worker.js', import.meta.url));
}

const GaseousPhaseTable = () => {
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(true);

  // 数据加载与解析
  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch('/src/assets/csv/b1b1b101_acc1_16g_Extraction_100w.csv');
        const reader = response.body.getReader();
        let result = '';
        let lineCount = 0;

        // 流式读取 + 采样控制
        while (lineCount < SAMPLE_SIZE) {
          const { done, value } = await reader.read();
          if (done) break;
          result += new TextDecoder().decode(value);
          lineCount = (result.match(/\n/g) || []).length;
        }

        // 使用Worker解析
        csvWorker.postMessage(result);
        csvWorker.onmessage = ({ data }) => {
          setTableData(parseData(data));
          setLoading(false);
        };
      } catch (error) {
        console.error('数据加载失败:', error);
        setLoading(false);
      }
    };

    loadData();
    
    return () => csvWorker?.terminate();
  }, []);

  // 数据解析逻辑
  const parseData = (rawData) => {
    return rawData.slice(1).map(row => { // 跳过header
      // 确保 row 是字符串
      if (typeof row !== 'string') {
        console.warn('Unexpected row type:', row);
        return {};
      }
      const [timestamp, x, y, z] = row.split(',');
      return {
        key: timestamp,
        timestamp: new Date(timestamp).toLocaleString(),
        x: parseFloat(x),
        y: parseFloat(y),
        z: parseFloat(z)
      };
    });
  };

  // 表格列配置
  const columns = [
    {
      title: '时间',
      dataIndex: 'timestamp',
      key: 'timestamp',
    },
    {
      title: 'X轴加速度',
      dataIndex: 'x',
      key: 'x',
    },
    {
      title: 'Y轴加速度',
      dataIndex: 'y',
      key: 'y',
    },
    {
      title: 'Z轴加速度',
      dataIndex: 'z',
      key: 'z',
    },
  ];

  return (
    <div className="gaseous-phase-table">
      {loading ? (
        <div>加载数据中...</div>
      ) : (
        <Table
          columns={columns}
          dataSource={tableData}
          pagination={{ pageSize: 10 }}
          scroll={{ y: 400 }}
        />
      )}
    </div>
  );
};

export default GaseousPhaseTable;