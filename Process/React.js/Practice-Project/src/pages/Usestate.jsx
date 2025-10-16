import { useState } from "react";

const Usestate = () => {
  //1 - Counter functionality
  const [number, setNumber] = useState(0);

  const Increment = () => {
    setNumber(number + 1);
  };
  const Decrement = () => {
    setNumber(number - 1);
  };
  const Reset = () => {
    setNumber(0);
  };

  //2 - Hide/Show box
  const [hide, setHide] = useState(true);
  const Boxhide = () => {
    setHide(!hide);
  };

  //3 - Hide/Show text
  const [show, setShow] = useState(true);
  const btn = () => {
    setShow(!show);
  };

  //4 - Style functionality (FIXED)
  const [textcolor, setTextcolor] = useState("black");
  const Changecolor = () => {
    setTextcolor(textcolor === "black" ? "red" : "black");
  };

  return (
    <>
      {/* 1 - Counter */}
      <div className="bg-amber-600 p-2">
        <div>
          <h1>Number : {number}</h1>
          <button onClick={Increment} className="bg-green-400 m-4 rounded">
            Increment
          </button>
          <button onClick={Decrement} className="bg-red-600 m-4 rounded">
            Decrement
          </button>
          <button onClick={Reset} className="bg-yellow-400 m-4 rounded">
            Reset
          </button>
        </div>
      </div>

      {/* 2 - Hide/Show Box */}
      <div>
        <button
          onClick={Boxhide}
          className="bg-blue-500 m-3 p-2 w-22 h-10 text-center rounded"
        >
          {hide ? "Hide" : "Show"}
        </button>
        <div>
          {hide ? (
            <h1 className="text-amber-50 bg-black m-4 p-5 rotate">round</h1>
          ) : null}
        </div>
      </div>

      {/* 3 - Hide/Show Text */}
      <div>
        <div>
          <button onClick={btn} className="bg-purple-500 m-2 p-2 rounded">
            {show ? "Hide" : "Show"}
          </button>
          {show && <h1>Selladurai</h1>}
        </div>
      </div>

      {/* 4 - Style Change (FIXED) */}
      <div>
        <div>
          <h1 style={{ color: textcolor }}>Welcome to Hooks concepts</h1>
          <button onClick={Changecolor} className="bg-red-600 m-5 p-3 rounded">
            Change color
          </button>
        </div>
      </div>
    </>
  );
};

export default Usestate;
