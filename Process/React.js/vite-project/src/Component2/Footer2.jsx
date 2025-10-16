import "../App2.css";
let title = "Learning Platform";
let para = `Empowering learners worldwide with interactive tutorials, guides,
            and resources to master JavaScript, React, Node.js, and modern web
            technologies.`;

const Footer2 = () => {
  return (
    <>
      <footer className="footer">
        <div className="footer-content">
          <h3>{title}</h3>
          <p>{para}</p>
        </div>

        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms & Conditions</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Learning Platform. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer2;
