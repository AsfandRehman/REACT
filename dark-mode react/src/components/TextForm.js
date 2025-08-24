import React from "react";
import { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("enter text here");

  const handleUpClick = () => {
    console.log("i am clicked");
    let newText = text.toUpperCase();
    setText(newText);
  };
  const handleLoClick = () => {
    console.log("i am clicked 2");
    let newText = text.toLowerCase();
    setText(newText);
  };
  return (
    <div className="container">
      <h2 className={`text-${props.text}`}>Enter the Text</h2>
      <textarea
        className="form-control"
        id="mybox"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={6}
      ></textarea>
      <label htmlFor="floatingTextarea"></label>

      <button
        className={`mx-2 my-3 text-${props.text} bg-${props.mode}`}
        onClick={handleUpClick}
      >
        Convert to UpperCase
      </button>
      <button
        className={`text-${props.text} bg-${props.mode}`}
        onClick={handleLoClick}
      >
        Convert to LowerCase
      </button>
      <h3 className={`mx-3 my-3 text-${props.text}`}>Your Text Summary</h3>
      <p className={`text-${props.text}`}>
        {text.split(" ").length} words and {text.length} Characters
      </p>
      <p className={`text-${props.text}`}>
        {0.008 * text.split("").length} minutes read
      </p>
      <h3 className={`mx-3 text-${props.text}`}>Preview</h3>
      <p className={`text-${props.text}`}>{text}</p>
    </div>
  );
}
