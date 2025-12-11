import React from "react";

function CycleNavigator({ cycles, selectedCycle, onSelect }) {
  if (!cycles || cycles.length === 0) return null;

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>Select Cycle</h3>

      {/* Dropdown */}
      <select
        value={selectedCycle?.cycle_number || ""}
        onChange={(e) => {
          const cycleNum = Number(e.target.value);
          const found = cycles.find((c) => c.cycle_number === cycleNum);
          onSelect(found);
        }}
        style={{
          padding: "8px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      >
        <option value="">Select a Cycle</option>
        {cycles.map((c) => (
          <option key={c.cycle_number} value={c.cycle_number}>
            Cycle {c.cycle_number}
          </option>
        ))}
      </select>

      {/* Previous / Next buttons */}
      <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
        <button
          onClick={() => {
            const index = cycles.findIndex(
              (c) => c.cycle_number === selectedCycle?.cycle_number
            );
            if (index > 0) onSelect(cycles[index - 1]);
          }}
          style={{
            padding: "6px 12px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          ◀ Previous
        </button>

        <button
          onClick={() => {
            const index = cycles.findIndex(
              (c) => c.cycle_number === selectedCycle?.cycle_number
            );
            if (index < cycles.length - 1)
              onSelect(cycles[index + 1]);
          }}
          style={{
            padding: "6px 12px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Next ▶
        </button>
      </div>
    </div>
  );
}

export default CycleNavigator;