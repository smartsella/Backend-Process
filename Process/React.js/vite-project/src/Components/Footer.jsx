import "../App.css";

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="footer-content">
          <h3>React Learning Platform</h3>
          <p>
            Learn React, JavaScript, and full-stack development with hands-on
            tutorials and projects. Build skills that scale.
          </p>
        </div>

        <div className="footer-links">
          <a href="">Privacy Policy</a>
          <a href="">Terms & Conditions</a>
          <a href="">Contact</a>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} React Learning Platform. All rights
            reserved.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
