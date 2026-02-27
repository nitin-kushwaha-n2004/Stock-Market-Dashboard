import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useTheme } from '../../context/ThemeContext';

const ChartComponent = ({ data }) => {
  const { theme } = useTheme();
  const textColor = theme === 'dark' ? '#e6edf3' : '#1a1a2e';
  const gridColor = theme === 'dark' ? '#21262d' : '#e0e0e0';

  if (!data || data.length === 0) return <div className="loader">No chart data available</div>;

  const chartData = data.map(d => ({
    date: d.date.slice(5), // MM-DD
    close: d.close,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
        <XAxis dataKey="date" tick={{ fill: textColor, fontSize: 12 }} />
        <YAxis domain={['auto', 'auto']} tick={{ fill: textColor, fontSize: 12 }} />
        <Tooltip
          contentStyle={{
            background: theme === 'dark' ? '#161b22' : '#fff',
            border: '1px solid #30363d',
            color: textColor,
          }}
          formatter={(value) => [`$${value.toFixed(2)}`, 'Close']}
        />
        <Line
          type="monotone"
          dataKey="close"
          stroke="#00d4aa"
          strokeWidth={2.5}
          dot={false}
          activeDot={{ r: 5 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default ChartComponent;
