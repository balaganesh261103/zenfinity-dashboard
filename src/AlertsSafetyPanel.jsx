function AlertsSafetyPanel({ cycle }) {
  if (!cycle) return null;

  const warnings = cycle.warnings || [];
  const protections = cycle.protections || [];

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Alerts & Safety</h3>

      {/* ---- WARNINGS ---- */}
      <div
        style={{
          padding: "10px",
          border: "1px solid #f5c6cb",
          background: "#f8d7da",
          borderRadius: "8px",
          marginBottom: "15px",
        }}
      >
        <h4 style={{ color: "#721c24" }}>Warnings</h4>

        {warnings.length === 0 ? (
          <p>No warnings</p>
        ) : (
          <ul>
            {warnings.map((warning, i) => (
              <li key={i}>{warning}</li>
            ))}
          </ul>
        )}
      </div>

      {/* ---- PROTECTIONS ---- */}
      <div
        style={{
          padding: "10px",
          border: "1px solid #bee5eb",
          background: "#d1ecf1",
          borderRadius: "8px",
          marginBottom: "15px",
        }}
      >
        <h4 style={{ color: "#0c5460" }}>Protections</h4>

        {protections.length === 0 ? (
          <p>No protections triggered</p>
        ) : (
          <ul>
            {protections.map((protection, i) => (
              <li key={i}>{protection}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default AlertsSafetyPanel;