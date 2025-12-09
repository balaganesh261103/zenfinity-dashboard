import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

function CycleDetailsChart({ cycle }) {
  if (!cycle) return null;

  // Temperature distribution (5° buckets)
  const temp5deg = Object.keys(cycle.temperature_dist_5deg || {}).map((key) => ({
    name: key,
    value: cycle.temperature_dist_5deg[key],
  }));

  // Temperature distribution (10° buckets)
  const temp10deg = Object.keys(cycle.temperature_dist_10deg || {}).map((key) => ({
    name: key,
    value: cycle.temperature_dist_10deg[key],
  }));

  // Basic numeric comparison
  const basicData = [
    { label: "Cycle Number", value: cycle.cycle_number },
    { label: "Energy", value: cycle.energy || cycle.energy_consumed || 0 },
    { label: "SOH Drop", value: cycle.soh_drop || 0 },
  ];

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Cycle Charts</h2>

      {/* BASIC BAR CHART */}
      <h3>Basic Cycle Stats</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={basicData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="blue" />
        </BarChart>
      </ResponsiveContainer>

      {/* TEMPERATURE CHART (5°) */}
      <h3>Temperature Distribution (5° Buckets)</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={temp5deg}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="red" />
        </LineChart>
      </ResponsiveContainer>

      {/* TEMPERATURE CHART (10°) */}
      <h3>Temperature Distribution (10° Buckets)</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={temp10deg}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="green" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CycleDetailsChart;