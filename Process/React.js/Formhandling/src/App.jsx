import { Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Homepage from "./Pages/Homepage";
import Props from "./Pages/Props";
import Fromhandle from "./Pages/Formhandle";
import Permistionletter from "./Pages/Permistionletter";
import Maincontent from "./Pages/Maincontent";
const App = () => {
  return (
    <>
      <div>
        <Navbar />
      </div>
      <div>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/props" element={<Props />} />
          <Route path="/formhandle" element={<Fromhandle />} />
          <Route path="/permistionletter" element={<Permistionletter />} />
          <Route path="/maincontent" element={<Maincontent />} />
        </Routes>
      </div>
    </>
  );
};
export default App;
