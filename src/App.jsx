import { useEffect, useState } from "react";
import { getSummary, getCycles } from "./services/api";
import CycleDetailsChart from "./CycleDetailsChart";  // <-- NEW IMPORT

function App() {
  const [summary, setSummary] = useState([]);
  const [cycles, setCycles] = useState([]);
  const [selectedCycle, setSelectedCycle] = useState(null); // modal

  // ------------ LOAD SUMMARY ------------
  useEffect(() => {
    async function load() {
      const response = await getSummary();
      console.log("API SUMMARY RESPONSE:", response);

      if (response && Array.isArray(response.summary)) {
        setSummary(response.summary);
      } else {
        setSummary([]);
      }
    }
    load();
  }, []);

  // ------------ LOAD CYCLES ------------
  async function handleViewCycles(imei) {
    console.log("Loading cycles for IMEI:", imei);
    const result = await getCycles(imei);

    if (result && Array.isArray(result.data)) {
      setCycles(result.data);
    } else {
      setCycles([]);
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Zenfinity Dashboard</h1>

      {/* ------------ SUMMARY ------------ */}
      <h2>Battery Summary</h2>
      {summary.length === 0 && <p>Loading...</p>}

      {summary.map((item, index) => (
        <div
          key={index}
          style={{
            padding: "15px",
            margin: "10px 0",
            border: "1px solid #ddd",
            borderRadius: "8px",
          }}
        >
          <h3>IMEI: {item.imei}</h3>
          <p>Total Cycles: {item.total_cycles}</p>
          <p>Average SOH: {item.avg_soc_across_cycles}</p>

          <button
            onClick={() => handleViewCycles(item.imei)}
            style={{
              marginTop: "10px",
              padding: "8px 12px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            View Cycles
          </button>
        </div>
      ))}

      {/* ------------ CYCLE HISTORY ------------ */}
      <h2>Cycle History</h2>
      {cycles.length === 0 && <p>No cycle data yet.</p>}

      {cycles.map((cycle, index) => (
        <div
          key={index}
          style={{
            padding: "10px",
            margin: "8px 0",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        >
          <p><b>Cycle:</b> {cycle.cycle_number}</p>
          <p><b>Energy:</b> {cycle.energy || cycle.energy_consumed}</p>
          <p><b>Date:</b> {cycle.cycle_start_time}</p>

          <button
            onClick={() => setSelectedCycle(cycle)}
            style={{
              marginTop: "10px",
              padding: "6px 12px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            View Cycle Details
          </button>
        </div>
      ))}

      {/* ------------ CYCLE DETAILS MODAL ------------ */}
      {selectedCycle && (
        <div
          style={{
            position: "fixed",
            top: "0",
            left: "0",
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              width: "90%",
              maxHeight: "80%",
              overflowY: "scroll",
            }}
          >
            <h2>Cycle Details</h2>

            <pre style={{ whiteSpace: "pre-wrap" }}>
              {JSON.stringify(selectedCycle, null, 2)}
            </pre>

            {/* ---------- CHARTS HERE ---------- */}
            <CycleDetailsChart cycle={selectedCycle} />

            <button
              onClick={() => setSelectedCycle(null)}
              style={{
                marginTop: "10px",
                padding: "8px 12px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;