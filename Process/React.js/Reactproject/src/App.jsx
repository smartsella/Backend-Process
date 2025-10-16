import { Route, Routes } from "react-router-dom";
import Homepage from "./pages/Homepage";
import Banner from "./pages/Banner";
import Rendaring from "./pages/Rendaring";
import Cards from "./pages/Cards";
import Usestate from "./pages/Usestate";
import Useeffect from "./pages/Useeffect";

const App = () => {
  return (
    <>
      <Homepage />
      <Routes>
        <Route path="/" element={<Banner />} />
        <Route path="/Cards" element={<Cards />} />
        <Route path="/Rendaring" element={<Rendaring />} />
        <Route path="/Usestate" element={<Usestate />} />
        <Route path="/Useeffect" element={<Useeffect />} />
      </Routes>
    </>
  );
};
export default App;
