import "../App2.css";
import pos from "../assets/layout5.png";

const Poster = () => {
  const bannerContent = {
    img: pos,
  };

  return (
    <>
      <section className="main-banner">
        <img src={bannerContent.img} />
      </section>
    </>
  );
};

export default Poster;
