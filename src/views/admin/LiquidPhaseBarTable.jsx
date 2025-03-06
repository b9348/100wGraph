import { useState, useEffect, useMemo } from 'react';
import ReactECharts from 'echarts-for-react';

// 开发环境采样量控制
const SAMPLE_SIZE =  Infinity;

// CSV解析Worker（需单独创建src/workers/csvParser.worker.js）
let csvWorker;
if (typeof window !== 'undefined') {
  csvWorker = new Worker(new URL('../../workers/csvParser.worker.js', import.meta.url));
}

const LiquidPhaseBarTable = () => {
  const [chartData, setChartData] = useState([]);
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
          setChartData(aggregateData(data));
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

  // 数据聚合逻辑
  const aggregateData = (rawData) => {
    const interval = 5000; // 5秒聚合窗口
    const aggregated = new Map();

    rawData.slice(1).forEach(row => { // 跳过header
      // 确保 row 是字符串
      if (typeof row !== 'string') {
        console.warn('Unexpected row type:', row);
        return;
      }
      const [timestamp, x] = row.split(','); // 修改为只取 timestamp 和 x
      const timeKey = Math.floor(new Date(timestamp).getTime() / interval) * interval;
      
      if (!aggregated.has(timeKey)) {
        aggregated.set(timeKey, { sum: 0, count: 0 });
      }
      
      const entry = aggregated.get(timeKey);
      entry.sum += parseFloat(x);
      entry.count++;
    });

    return Array.from(aggregated).map(([time, { sum, count }]) => ({
      time: new Date(time),
      value: sum / count
    }));
  };

  // ECharts配置
  const chartOptions = useMemo(() => ({
    dataset: {
      source: chartData,
      dimensions: ['time', 'value']
    },
    xAxis: {
      type: 'time',
      axisLabel: { rotate: 45 },
      splitLine: { show: false }
    },
    yAxis: { name: '加速度值' },
    series: [{
      type: 'bar',
      large: true,
      progressive: 2000,
      encode: { x: 'time', y: 'value' },
      animation: false,
      label: {
        show: true,
        position: 'top'
      }
    }],
    dataZoom: [{
      type: 'inside',
      start: 0,
      end: 100 // 修改 end 属性为 100
    }],
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    }
  }), [chartData]);

  return (
    <div className="gaseous-phase-chart">
      {loading ? (
        <div>加载数据中... </div>
      ) : (
        <ReactECharts
          option={chartOptions}
          style={{ height: '600px', width: '100%' }}
          opts={{ renderer: 'canvas' }}
        />
      )}
    </div>
  );
};

export default LiquidPhaseBarTable;