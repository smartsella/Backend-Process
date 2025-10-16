import "../App2.css";
import cardone from "../assets/layout1.png";
import cardtwo from "../assets/layout2.png";
import cardthree from "../assets/layout3.png";
import cardfour from "../assets/layout4.png";

const Layout = () => {
  const cards = [
    {
      img: cardone,
      title: "Learning Basics",
      description:
        "Start your journey with foundational concepts in JavaScript, HTML, and CSS. Build confidence and move towards advanced topics step by step.",
    },
    {
      img: cardtwo,
      title: "Books",
      description:
        "Explore curated books and tutorials covering programming, web development, and modern technologies to enhance your skills efficiently.",
    },
    {
      img: cardthree,
      title: "UPSC Books List",
      description:
        "A collection of must-have reference books for UPSC preparation, focusing on general studies, current affairs, and exam-oriented content.",
    },
    {
      img: cardfour,
      title: "Novel Books",
      description:
        "Dive into fiction and novels that improve creativity, critical thinking, and language skills while enjoying captivating stories.",
    },
  ];

  return (
    <>
      <section className="cards">
        {cards.map((card, index) => (
          <div key={index} className="card">
            <img src={card.img} />
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </section>
    </>
  );
};

export default Layout;
