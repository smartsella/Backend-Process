import logo from "../assets/learn1.png";
import "../App2.css";

const Nav = () => {
  const navLinks = ["Home", "About", "Courses", "Contact"];

  return (
    <>
      <nav className="navbar">
        <div className="nav-logo">
          <img src={logo} width="60px" alt="logo" />
          <h2>Learning Platform</h2>
        </div>

        <div className="nav-links">
          {navLinks.map((link, index) => (
            <a key={index}>{link}</a>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Nav;
