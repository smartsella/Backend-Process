import { Link } from "react-router-dom";
import Logo from "../assets/card4.png";

const Navbar = () => {
  return (
    <>
      <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo Section */}
            <div className="flex items-center space-x-3">
              <div className="p-[2px] rounded-full bg-gradient-to-r from-cyan-400 to-blue-500">
                <img src={Logo} alt="logo" className="w-10 h-10 rounded-full" />
              </div>
              <h2 className="text-2xl font-bold tracking-wide text-cyan-400">
                Practice Section
              </h2>
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex space-x-6 text-lg font-medium">
              <Link
                to="/"
                className="hover:text-cyan-400 transition relative group"
              >
                Home
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-cyan-400 transition-all group-hover:w-full"></span>
              </Link>
              <Link
                to="/Cards"
                className="hover:text-cyan-400 transition relative group"
              >
                Cards
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-cyan-400 transition-all group-hover:w-full"></span>
              </Link>
              <Link
                to="/Rendaring"
                className="hover:text-cyan-400 transition relative group"
              >
                Rendaring
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-cyan-400 transition-all group-hover:w-full"></span>
              </Link>
              <Link
                to="/UseState"
                className="hover:text-cyan-400 transition relative group"
              >
                UseState
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-cyan-400 transition-all group-hover:w-full"></span>
              </Link>
              <Link
                to="/Useeffect"
                className="hover:text-cyan-400 transition relative group"
              >
                UseEffect
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-cyan-400 transition-all group-hover:w-full"></span>
              </Link>
            </div>

            {/* Buttons Section */}
            <div className="flex space-x-3">
              <button className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-600 text-white font-semibold transition shadow-md">
                Login
              </button>
              <button className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white font-semibold transition shadow-md">
                Register
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
