import { useState } from "react";

const Usestate = () => {
  const [hide, setHide] = useState(true);
  const [number, setNumber] = useState(1);
  const [series, setSeries] = useState([]);
  const [number_s, setNumber_s] = useState(0);
  const [text, setText] = useState("");
  const [agree, setAgree] = useState(false);

  // boxhide
  const boxhide = () => setHide(!hide);

  // counter
  const increment = () => setNumber(number + 1);
  const decrement = () => setNumber(number - 1);
  const reset = () => setNumber(0);

  // fibonacci
  const start = () => {
    let n = 0;
    let nn = 1;
    let result = [n, nn];
    for (let i = 2; i < number_s; i++) {
      let nextnum = n + nn;
      result.push(nextnum);
      n = nn;
      nn = nextnum;
    }
    setSeries(result);
  };

  const design = {
    backgroundColor: hide ? "black" : "yellow",
    color: hide ? "white" : "black",
    padding: "20px",
    borderRadius: "20px",
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-10 text-center text-white rounded-b-3xl shadow-lg">
        <h1 className="text-3xl font-bold">⚡ useState Playground</h1>
        <p className="text-sm opacity-90">
          Demo of React hooks with toggle, counter, Fibonacci & inputs
        </p>
      </div>

      {/* Box Toggle */}
      <div className="flex justify-center">
        <div style={design} className="shadow-lg">
          <h1 className="font-bold">This is a Box</h1>
        </div>
      </div>
      <div className="text-center">
        <button
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          onClick={boxhide}
        >
          {hide ? "Hide" : "Show"}
        </button>
      </div>

      {/* Counter */}
      <div className="text-center">
        <h2 className="text-xl font-semibold mb-3">Counter</h2>
        <div className="bg-black text-white w-20 h-20 flex justify-center items-center rounded-full mx-auto mb-3 shadow-lg">
          <h1 className="text-2xl">{number}</h1>
        </div>
        <div className="flex justify-center gap-3">
          <button
            className="bg-green-600 px-4 py-1 text-white rounded hover:bg-green-700"
            onClick={increment}
          >
            ➕ Increment
          </button>
          <button
            className="bg-red-600 px-4 py-1 text-white rounded hover:bg-red-700"
            onClick={decrement}
          >
            ➖ Decrement
          </button>
          <button
            className="bg-gray-600 px-4 py-1 text-white rounded hover:bg-gray-700"
            onClick={reset}
          >
            🔄 Reset
          </button>
        </div>
      </div>

      {/* Fibonacci */}
      <div className="text-center space-y-3">
        <h2 className="text-xl font-semibold text-purple-700">
          Fibonacci Series
        </h2>
        <input
          type="number"
          className="border px-3 py-1 rounded text-center"
          placeholder="Enter length"
          onChange={(e) => setNumber_s(Number(e.target.value))}
        />
        <div>
          <button
            className="bg-purple-600 text-white px-4 py-1 rounded hover:bg-purple-700"
            onClick={start}
          >
            Generate
          </button>
        </div>
        <div className="flex flex-wrap gap-2 justify-center">
          {series.map((num, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm shadow"
            >
              {num}
            </span>
          ))}
        </div>
      </div>

      {/* Text Input */}
      <div className="text-center space-y-2">
        <h2 className="text-xl font-semibold text-green-700">Text Input</h2>
        <input
          type="text"
          className="border px-3 py-1 rounded w-64"
          placeholder="Type something..."
          onChange={(e) => setText(e.target.value)}
        />
        <p className="italic text-gray-600">
          You typed: <span className="font-bold">{text}</span>
        </p>
      </div>

      {/* Checkbox Example */}
      <div className="text-center">
        <label className="flex items-center justify-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={agree}
            onChange={() => setAgree(!agree)}
          />
          <span>I agree to the terms</span>
        </label>
        {agree && (
          <p className="mt-2 text-green-600 font-medium">
            ✅ Agreement accepted
          </p>
        )}
      </div>
    </div>
  );
};

export default Usestate;
