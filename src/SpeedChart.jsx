import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function SpeedChart({ cycles }) {
  if (!cycles || cycles.length === 0) return null;

  // Format data for speed chart
  const speedData = cycles.map((c) => ({
    cycle: c.cycle_number,
    avg_speed: c.average_speed || 0,
    max_speed: c.max_speed || 0,
  }));

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Speed Trend Across Cycles</h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={speedData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="cycle" />
          <YAxis />
          <Tooltip />

          {/* Average Speed */}
          <Line
            type="monotone"
            dataKey="avg_speed"
            stroke="blue"
            name="Average Speed (km/h)"
          />

          {/* Max Speed */}
          <Line
            type="monotone"
            dataKey="max_speed"
            stroke="red"
            name="Max Speed (km/h)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SpeedChart;