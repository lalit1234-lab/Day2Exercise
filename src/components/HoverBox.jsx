import React, { useState } from "react";

function HoverBox() {
  const [color, setColor] = useState("blue");

  return (
    <div
      onMouseEnter={() => setColor("red")}
      onMouseLeave={() => setColor("blue")}
      style={{
        width: "200px",
        height: "200px",
        backgroundColor: color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white"
      }}
    >
      Hover me
    </div>
  );
}

export default HoverBox;