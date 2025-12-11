import { useEffect, useState } from "react";
import { getSummary, getCycles } from "./services/api";

// Components
import CycleDetailsChart from "./CycleDetailsChart";
import CycleNavigator from "./CycleNavigator";
import SocTrendChart from "./SocTrendChart";
import SpeedChart from "./SpeedChart";
import DistanceTrendChart from "./DistanceTrendChart";
import VoltageChart from "./VoltageChart";
import SohTrendChart from "./SohTrendChart";
import TemperatureTrendChart from "./TemperatureTrendChart";
import AlertsSafetyPanel from "./AlertsSafetyPanel";
import ChargingInsights from "./ChargingInsights";

function App() {
  const [summary, setSummary] = useState([]);
  const [cycles, setCycles] = useState([]);
  const [selectedCycle, setSelectedCycle] = useState(null);

  // ----------- LOAD SUMMARY DATA -----------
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

  // ----------- LOAD CYCLES FOR A BATTERY -----------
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

      {/* ----------- SUMMARY SECTION ----------- */}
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

      {/* ----------- CYCLE HISTORY ----------- */}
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

      {/* ----------- CYCLE DETAILS MODAL ----------- */}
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

            {/* ----------- NAVIGATOR ----------- */}
            <CycleNavigator
              cycles={cycles}
              selectedCycle={selectedCycle}
              onSelect={(c) => setSelectedCycle(c)}
            />

            {/* ----------- RAW JSON ----------- */}
            <pre style={{ whiteSpace: "pre-wrap" }}>
              {JSON.stringify(selectedCycle, null, 2)}
            </pre>

            {/* ----------- ALERTS & SAFETY ----------- */}
            <AlertsSafetyPanel cycle={selectedCycle} />

            {/* ----------- CHARGING INSIGHTS ----------- */}
            <ChargingInsights cycle={selectedCycle} />

            {/* ----------- CYCLE DETAILS CHART ----------- */}
            <CycleDetailsChart cycle={selectedCycle} />

            {/* ----------- LONG TERM ANALYSIS ----------- */}
            <h2 style={{ marginTop: "30px" }}>📈 Long-Term Analysis (Across All Cycles)</h2>

            <SocTrendChart cycles={cycles} />
            <SpeedChart cycles={cycles} />
            <DistanceTrendChart cycles={cycles} />
            <VoltageChart cycles={cycles} />
            <SohTrendChart cycles={cycles} />
            <TemperatureTrendChart cycles={cycles} />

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