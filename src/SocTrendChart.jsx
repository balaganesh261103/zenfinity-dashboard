import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function SocTrendChart({ cycles }) {
  if (!cycles || cycles.length === 0) return null;

  // Format data for chart
  const socData = cycles.map((c) => ({
    cycle: c.cycle_number,
    avg: c.average_soc,
    min: c.min_soc,
    max: c.max_soc,
  }));

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>SOC Trend Across Cycles</h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={socData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="cycle" label="Cycle" />
          <YAxis />
          <Tooltip />

          <Line type="monotone" dataKey="avg" stroke="blue" name="Average SOC" />
          <Line type="monotone" dataKey="min" stroke="red" name="Min SOC" />
          <Line type="monotone" dataKey="max" stroke="green" name="Max SOC" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SocTrendChart;