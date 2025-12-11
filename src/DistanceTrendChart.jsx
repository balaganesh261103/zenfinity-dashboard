import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function DistanceTrendChart({ cycles }) {
  if (!cycles || cycles.length === 0) return null;

  const distData = cycles.map((cycle) => ({
    name: "Cycle " + cycle.cycle_number,
    distance: cycle.distance || cycle.distance_travelled || 0,
  }));

  return (
    <div style={{ marginTop: "30px" }}>
      <h3>Distance Travelled per Cycle</h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={distData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="distance" stroke="purple" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default DistanceTrendChart;