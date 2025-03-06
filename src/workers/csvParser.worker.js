self.onmessage = function(e) {
  const csvText = e.data;
  const rows = csvText.split('\n').slice(0, -1); // 去除最后空行
  const parsed = rows.map(row => {
    const [rowkey, x, y, z] = row.split(',');
    // 返回字符串而不是对象
    return `${rowkey},${x},${y},${z}`;
  });
  self.postMessage(parsed);
};