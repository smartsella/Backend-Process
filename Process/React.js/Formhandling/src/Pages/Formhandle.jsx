import { useEffect, useState } from "react";

const Formhandle = () => {
  const [form, setForm] = useState({ email: "", password: "", mobile: "" });
  const [formdatas, setFormDatas] = useState([]);
  const [msg, setMsg] = useState("");

  const handledata = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    //console.log(form);
  };

  useEffect(() => {
    localStorage.setItem("usertable", JSON.stringify(formdatas));
  }, [formdatas]);

  useEffect(() => {
    const daats = localStorage.getItem("usertable");

    if (daats) setFormDatas(JSON.parse(daats));
  }, []);

  const validation = () => {
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) return "Invalid email";
    if (form.password.length < 6)
      return "Please password must be above 6 digit";
    if (!form.mobile.match(/^\d{10}$/))
      return "Please enter the 10 digi mobile number";
    return "";
  };

  const handlesubmit = (a) => {
    a.preventDefault();

    const msg = validation();
    if (msg) {
      setMsg(msg);
      return;
    }

    setFormDatas([...formdatas, form]);

    alert("Register succfully done");

    setMsg("");
    setForm({ email: "", password: "", mobile: "" });
    //  console.log(formdatas);
  };

  return (
    <>
      <div>
        <form onSubmit={handlesubmit}>
          <label htmlFor="">Email :</label>
          <input
            className="bg-blend-lighten border-2 m-2 rounded bg-amber-100"
            type="email"
            name="email"
            value={form.email}
            onChange={handledata}
            placeholder="Enter your Email"
          />
          <label htmlFor="">Password :</label>
          <input
            className="bg-blend-lighten border-2 m-2 rounded bg-amber-100"
            type="password"
            name="password"
            value={form.password}
            onChange={handledata}
            placeholder="Enter your Password"
          />
          <label htmlFor="">Mobile Number :</label>
          <input
            className="bg-blend-lighten border-2 m-2 rounded bg-amber-100"
            type="text"
            name="mobile"
            value={form.mobile}
            onChange={handledata}
            placeholder="Enter your Mobile Number"
          />
          <br />
          <button
            type="submit"
            value="Submit"
            className="bg-red-500 m-3 min-w-auto p-2 border-2"
          >
            Submit
          </button>
        </form>
      </div>

      <div>
        <p style={{ color: "red" }}>{msg}</p>
      </div>

      <table>
        <thead>
          <tr>
            <th>Email</th>
            <th>Mobile</th>
            <th>Password</th>
          </tr>
        </thead>

        <tbody>
          {formdatas.map((e, i) => (
            <tr key={i + 1}>
              <td>{e.email}</td>
              <td>{e.password}</td>
              <td>{e.mobile}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Formhandle;
