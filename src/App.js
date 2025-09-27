import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => {
    if (count > 0) setCount(count - 1);
  };
  const reset = () => setCount(0);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f3f4f6", // light gray background
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          textAlign: "center",
          width: "300px",
        }}
      >
        <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "16px" }}>
          Counter App
        </h2>
        <p style={{ fontSize: "28px", fontWeight: "600", marginBottom: "20px" }}>
          {count}
        </p>
        <div>
          <button
            onClick={increment}
            style={{
              backgroundColor: "#22c55e",
              color: "white",
              padding: "8px 16px",
              border: "none",
              borderRadius: "6px",
              margin: "4px",
              cursor: "pointer",
            }}
          >
            +
          </button>
          <button
            onClick={decrement}
            style={{
              backgroundColor: "#ef4444",
              color: "white",
              padding: "8px 16px",
              border: "none",
              borderRadius: "6px",
              margin: "4px",
              cursor: "pointer",
            }}
          >
            -
          </button>
          <button
            onClick={reset}
            style={{
              backgroundColor: "#6b7280",
              color: "white",
              padding: "8px 16px",
              border: "none",
              borderRadius: "6px",
              margin: "4px",
              cursor: "pointer",
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;
