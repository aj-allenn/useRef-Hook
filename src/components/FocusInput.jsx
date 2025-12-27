import React, { useRef } from "react";
import "./FocusInput.css";

function FocusInput() {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  return (
    <div className="container">
    <input
    ref={inputRef}
    type="text"
    placeholder="Click button to focus me"
    className="input-box"
  />
  <button onClick={handleFocus} className="focus-btn">
    Focus Input
  </button>
</div>
  )
}

export default FocusInput;
