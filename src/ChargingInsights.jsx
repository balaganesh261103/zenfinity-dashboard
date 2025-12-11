function ChargingInsights({ cycle }) {
  if (!cycle) return null;

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Charging Insights</h3>

      <div
        style={{
          padding: "15px",
          border: "1px solid #cce5ff",
          background: "#e9f7ff",
          borderRadius: "10px",
          marginBottom: "15px",
        }}
      >
        <p><b>Charging Events:</b> {cycle.charging_instances_count ?? "No data"}</p>
        <p><b>Average SOC at Charge Start:</b> {cycle.average_charge_start_soc ?? "No data"}%</p>
      </div>
    </div>
  );
}

export default ChargingInsights;