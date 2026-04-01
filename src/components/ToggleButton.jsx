import  { useState } from "react";

function ToggleBUtton ()

{
    const [isOn, setIsOn]=useState(true);
    return (
        <div
        style={{
            margin: "10px",
        }}>
            <h1>{isOn ? "ON" : "OFF"}</h1>
            <button style={{
        backgroundColor:"grey",
        color: "white",
        padding: "10px 20px",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        margin: "10px",
        width: "100px",
      }}
            onClick={() => setIsOn(!isOn)}>
                Toggle
            </button>

        
        </div>
    )
}

export default ToggleBUtton;