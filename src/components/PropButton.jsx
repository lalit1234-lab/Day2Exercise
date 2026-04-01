import React from "react";

const PropButton = ({ label, color }) => {
  return (
    // dynamic colour and label are set based on prop 
    <button
      style={{
        backgroundColor: color,
        color: "white",
        padding: "10px 20px",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        margin: "10px",
        width: "100px",
      }}
    >
      {label}
    </button>
  );
};

export default PropButton;