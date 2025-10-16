import { useEffect, useState } from "react";

const Formhandling = () => {
  const [num, setNum] = useState({ name: "", age: "" });

  // input field value handle panna
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNum((prev) => ({ ...prev, [name]: value }));
  };

  // submit panna localStorage-la store pannu
  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("formData", JSON.stringify(num));
    console.log("Data stored:", num);
  };

  // get data button press panna localStorage-la iruka data read pannu
  const getData = () => {
    const stored = localStorage.getItem("formData");
    if (stored) {
      const parsed = JSON.parse(stored);
      console.log("Fetched from localStorage:", parsed);
    } else {
      console.log("No data found in localStorage");
    }
  };

  // check pannanum na, mount aagumbodhu data irundha console panna
  useEffect(() => {
    const stored = localStorage.getItem("formData");
    if (stored) {
      console.log("Already saved:", JSON.parse(stored));
    }
  }, []);

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Name :</label>
        <input
          type="text"
          name="name"
          placeholder="Enter Your Name"
          value={num.name}
          onChange={handleChange}
        />

        <label>Age :</label>
        <input
          type="number"
          name="age"
          placeholder="Enter Your Age"
          value={num.age}
          onChange={handleChange}
        />

        <button type="submit">Submit</button>
        <button type="button" onClick={getData}>
          Get Data
        </button>
      </form>
    </div>
  );
};

export default Formhandling;
