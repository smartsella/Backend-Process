import card1 from "../assets/reactnative.png";
import card2 from "../assets/reacttrain.png";
import card3 from "../assets/js-react.png";
import card4 from "../assets/card4.png";

const Cards = () => {
  const cardData = [
    {
      img: card1,
      title: "React Native",
      desc: "Build cross-platform mobile apps with React Native. Learn components, navigation, APIs, and performance tuning.",
      price: "$49.99",
      rating: "⭐⭐⭐⭐",
      link: "#",
    },
    {
      img: card2,
      title: "React Training",
      desc: "Master React step by step. Includes hooks, context API, advanced state management, and testing.",
      price: "$59.99",
      rating: "⭐⭐⭐⭐⭐",
      link: "#",
    },
    {
      img: card3,
      title: "JS + React",
      desc: "Strengthen your JavaScript fundamentals while learning React. Perfect for beginners moving into frontend dev.",
      price: "$39.99",
      rating: "⭐⭐⭐⭐",
      link: "#",
    },
    {
      img: card4,
      title: "React Tutorials",
      desc: "Video tutorials covering React basics, advanced patterns, and real-world projects.",
      price: "$29.99",
      rating: "⭐⭐⭐",
      link: "#",
    },
  ];

  return (
    <section className="min-h-screen bg-gray-100 py-12 px-6">
      <h2 className="text-3xl font-bold text-center text-indigo-700 mb-10">
        🚀 Featured React Courses...
      </h2>

      {/* Grid Layout */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-7xl mx-auto">
        {cardData.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <img
              src={card.img}
              alt={card.title}
              className="w-full h-40 object-cover"
            />
            <div className="p-5 flex flex-col h-full">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {card.title}
              </h3>
              <p className="text-gray-600 text-sm flex-grow">{card.desc}</p>

              {/* Price + Rating - FIXED THIS PART */}
              <div className="mt-3 flex items-center justify-between">
                <button className="text-lg font-bold text-indigo-600">
                  {card.price}
                </button>
                <span className="text-black text-lg">{card.rating}</span>
              </div>

              {/* Buttons */}
              <div className="mt-4 flex items-center justify-between">
                <a
                  href={card.link}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-indigo-500 hover:from-indigo-600 hover:to-purple-600 text-white font-semibold shadow-md hover:shadow-xl transition"
                >
                  Buy Now 🛒
                </a>
                <button className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold transition">
                  Save 💾
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Extra Section */}
      <div className="max-w-4xl mx-auto text-center mt-16 bg-gradient-to-r from-indigo-100 to-purple-100 p-10 rounded-2xl shadow-xl">
        <h3 className="text-2xl font-bold text-indigo-700 mb-3">
          Why Learn React?
        </h3>
        <p className="text-gray-700 leading-relaxed">
          React powers some of the world's biggest applications — Facebook,
          Instagram, Netflix, and more. With strong demand in the job market,
          React developers are always in need. Whether you're aiming for a
          career in frontend, mobile development, or full-stack engineering,
          React is the skill that opens doors.
        </p>
        <button className="mt-6 px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold shadow-md hover:shadow-xl hover:scale-110 transition duration-300">
          Get Started Today 🚀
        </button>
      </div>
    </section>
  );
};

export default Cards;
