import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <div className="bg-blue-500 flex items-center p-8 justify-evenly text-amber-50">
        <Link to="/">Homepage</Link>
        <Link to="/props">Props</Link>
        <Link to="/formhandle">Formhandle</Link>
        <Link to="/permistionletter">Permistion letter</Link>
        <Link to="/maincontent">Main Content</Link>
      </div>
    </>
  );
};
export default Navbar;
