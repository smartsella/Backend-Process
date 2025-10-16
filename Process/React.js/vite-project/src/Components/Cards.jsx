import cardone from "../assets/card1.png";
import cardtwo from "../assets/card2.png";
import cardthree from "../assets/card3.png";
import cardfour from "../assets/card4.png";
import "../App.css";

const Cards = () => {
  return (
    <>
      <div className="cards">
        <div className="card">
          <img src={cardone} width="10px" alt="Tutor 1" />
          <h3>Learn React Basics</h3>
          <p>
            Kickstart your journey with React fundamentals like components,
            props, and state management.
          </p>
        </div>

        <div className="card">
          <img src={cardtwo} alt="Tutor 2" />
          <h3>Master JavaScript</h3>
          <p>
            Deep dive into modern JavaScript concepts essential for any React
            developer.
          </p>
        </div>

        <div className="card">
          <img src={cardthree} alt="Tutor 3" />
          <h3>Explore Node.js</h3>
          <p>
            Learn how to build scalable backend services with Node.js and
            Express.
          </p>
        </div>

        <div className="card">
          <img src={cardfour} alt="Tutor 4" />
          <h3>Full-Stack Projects</h3>
          <p>
            Apply your knowledge by creating real-world projects with the MERN
            stack.
          </p>
        </div>
      </div>
    </>
  );
};

export default Cards;
