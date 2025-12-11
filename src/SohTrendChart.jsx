import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

function SohTrendChart({ cycles }) {
  if (!cycles || cycles.length === 0) return null;

  // Prepare data for chart: cycle_number vs soh_drop
  const data = cycles.map((c) => ({
    cycle: "Cycle " + c.cycle_number,
    soh_drop: c.soh_drop || 0,
    avg_soc: c.average_soc || 0
  }));

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>SOH Trend Across Cycles</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="cycle" />
          <YAxis />
          <Tooltip />

          {/* SOH Drop Line */}
          <Line type="monotone" dataKey="soh_drop" stroke="red" />

          {/* Average SOC line (optional bonus) */}
          <Line type="monotone" dataKey="avg_soc" stroke="blue" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SohTrendChart;