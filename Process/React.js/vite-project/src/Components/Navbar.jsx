import "../App.css";

const Navbar = () => {
  return (
    <>
      <nav>
        <img src="/react.png" width="100px" alt="React-logo" />
        <h2>React Learning Platform</h2>
        <div>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
      </nav>
    </>
  );
};
export default Navbar;
