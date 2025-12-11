import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

function TemperatureTrendChart({ cycles }) {
  if (!cycles || cycles.length === 0) return null;

  // Prepare chart data: cycle_number vs average_temperature
  const data = cycles.map((c) => ({
    cycle: "Cycle " + c.cycle_number,
    avg_temp: c.average_temperature || 0
  }));

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Average Temperature Across Cycles</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="cycle" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="avg_temp" stroke="orange" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default TemperatureTrendChart;