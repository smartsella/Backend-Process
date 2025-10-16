import { useEffect, useState } from "react";

const Useeffect2 = () => {
  const [num1, setNum1] = useState(1);
  const [num2, setNum2] = useState(5);

  useEffect(() => {}, [num1, num2]);

  return (
    <>
      <h1>{num1}</h1>
      <button onClick={() => setNum1((cur) => cur + 1)}>Increment</button>
      <h1>{num2}</h1>
      <button onClick={() => setNum2((mul) => mul * 2)}>Multiplication</button>
    </>
  );
};

export default Useeffect2;
