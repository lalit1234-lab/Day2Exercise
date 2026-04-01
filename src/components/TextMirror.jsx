import React, { useState } from "react";

function TextMirror() {
  const [text, setText] = useState("");

  return (
    <div
      style={{margin:"10px"}}
        >
      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <p
        style={{margin:"10px"}}
      >{text}</p>
    </div>
  );
}

export default TextMirror;