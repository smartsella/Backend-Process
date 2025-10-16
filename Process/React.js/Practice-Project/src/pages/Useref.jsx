import { useRef, useState } from "react";

const Useref = () => {
  const [text, setText] = useState("");
  const [submittedText, setSubmittedText] = useState("");
  const inputRef = useRef();

  const display = (e) => {
    e.preventDefault();
    console.log("Input value:", inputRef.current.value);
    setSubmittedText(inputRef.current.value);
  };

  return (
    <form>
      <label>Name :</label>
      <input
        type="text"
        placeholder="Enter Your Name"
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {/* 1️⃣ useState live update */}
      <p>Typing value (useState): {text}</p>

      {/* 2️⃣ safe info from ref */}
      <p>
        Ref element tag:{" "}
        {inputRef.current ? inputRef.current.tagName : "Not loaded yet"}
      </p>

      {/* 3️⃣ Value from ref after submit */}
      <p>Submitted value (from useRef): {submittedText}</p>

      <button onClick={display}>Submit</button>
    </form>
  );
};

export default Useref;
