import React, { useState } from "react";

function TrafficLight() {
  const [color, setColor] = useState("");

  const getMessage = () => {
    switch (color) {
      case "red":
        return "Stop";
      case "yellow":
        return "Slow Down";
      case "green":
        return "Go";
      default:
        return "Select a color";
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Traffic Light</h2>

      {/* Buttons */}
      <button
        onClick={() => setColor("red")}
        style={{ backgroundColor: "red", margin: "5px", color: "white" }}
      >
        Red
      </button>

      <button
        onClick={() => setColor("yellow")}
        style={{ backgroundColor: "yellow", margin: "5px" }}
      >
        Yellow
      </button>

      <button
        onClick={() => setColor("green")}
        style={{ backgroundColor: "green", margin: "5px", color: "white" }}
      >
        Green
      </button>

      {/* Message */}
      <p style={{ marginTop: "20px", fontSize: "18px" }}>
        {getMessage()}
      </p>
    </div>
  );
}

export default TrafficLight;