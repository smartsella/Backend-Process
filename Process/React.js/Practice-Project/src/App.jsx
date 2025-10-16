import { Route, Routes } from "react-router-dom";
import Navbar from "./component/Navbar";
import React from "./pages/React";
import Project from "./pages/Project";
import UseState from "./pages/useState";
import Useeffect from "./pages/Useeffect";
import Banner from "./pages/Banner";
import Props from "./pages/Props";
import Useeffect2 from "./pages/Useeffect2";
import UseRef from "./pages/Useref";
import FormHandling from "./pages/Formhandling";
import UseMemo from "./pages/Usememo";

const App = () => {
  const obj = { name: "React", age: 31 };

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Banner />} />
        <Route path="/react" element={<React />} />
        <Route path="usestate" element={<UseState />} />
        <Route path="useeffect" element={<Useeffect />} />
        <Route path="/project" element={<Project />} />
        <Route path="/props" element={<Props user={obj} />} />
        <Route path="/useeffect2" element={<Useeffect2 />} />
        <Route path="/useref" element={<UseRef />} />
        <Route path="/formhandling" element={<FormHandling />} />
        <Route path="/usememo" element={<UseMemo />} />
      </Routes>
    </>
  );
};

export default App;
