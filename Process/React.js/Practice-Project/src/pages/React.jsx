import { useState } from "react";

const Rendaring = () => {
  const [hide, setHide] = useState(true);
  const Change = () => {
    setHide(!hide);
  };

  const [num, setNum] = useState(0);
  const Increase = () => {
    setNum(num + 1);
  };
  const Decrease = () => {
    setNum(num - 1);
  };
  const Reset = () => {
    setNum(0);
  };

  const [btnColor, setBtnColor] = useState("blue");
  const changeBtnColor = () => {
    setBtnColor(btnColor === "blue" ? "red" : "blue");
  };

  return (
    <>
      <div>
        {hide ? <h1>Welcome to React</h1> : ""}
        <button onClick={Change}>Change</button>
      </div>

      <div>
        <h1>Number : {num}</h1>
        <button onClick={Increase} className="bg-amber-400 w-2xs">
          increase
        </button>
        <br />
        <button onClick={Decrease} className="bg-amber-900 w-2xs">
          decreace
        </button>
        <br />
        <button onClick={Reset} className="bg-red-600 w-2xs">
          reset
        </button>
        <br />
      </div>

      <div>
        <button
          onClick={changeBtnColor}
          style={{
            backgroundColor: btnColor,
            color: "white",
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
          }}
        >
          Change Button Color
        </button>
      </div>
    </>
  );
};
export default Rendaring;
