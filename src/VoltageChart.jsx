import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function VoltageChart({ cycles }) {
  if (!cycles || cycles.length === 0) return null;

  const voltageData = cycles.map((cycle) => ({
    name: "Cycle " + cycle.cycle_number,
    min: cycle.min_voltage || 0,
    max: cycle.max_voltage || 0,
    avg: cycle.avg_voltage || 0,
  }));

  return (
    <div style={{ marginTop: "30px" }}>
      <h3>Voltage Pattern Across Cycles</h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={voltageData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />

          <Line type="monotone" dataKey="min" stroke="red" />
          <Line type="monotone" dataKey="max" stroke="green" />
          <Line type="monotone" dataKey="avg" stroke="blue" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default VoltageChart;