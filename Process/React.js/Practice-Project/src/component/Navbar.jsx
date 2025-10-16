import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <nav className="flex justify-center gap-6 bg-white-800 p-4 shadow-md">
        <Link to="/" className="hover:text-yellow-400">
          Home
        </Link>
        <Link to="/react" className="hover:text-yellow-400">
          React
        </Link>
        <Link to="/usestate" className="hover:text-yellow-400">
          UseState
        </Link>
        <Link to="/useeffect" className="hover:text-yellow-400">
          UseEffect
        </Link>
        <Link to="/project" className="hover:text-yellow-400">
          Project
        </Link>
        <Link to="/props" className="hover:text-yellow-400">
          Props
        </Link>
        <Link to="/useeffect2" className="hover:text-yellow-400">
          UseEffect2
        </Link>
        <Link to="/useref" className="hover:text-yellow-400">
          UseRef
        </Link>
        <Link to="/formhandling" className="hover:text-yellow-400">
          FormHandling
        </Link>
        <Link to="/usememo" className="hover:text-yellow-400">
          useMemo
        </Link>
      </nav>
    </>
  );
};

export default Navbar;
