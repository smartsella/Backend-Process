import { useEffect, useState } from "react";

const Useeffect = () => {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const res = await fetch("https://dummyjson.com/products?limit=20");
    const result = await res.json();
    // Simulate delay
    setTimeout(() => {
      setData(result.products);
    }, 1500);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Extra content section */}

      <h2 className="text-2xl font-bold mb-4 text-blue-700">Products List</h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data.map((e, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-200 p-4 flex flex-col items-center"
          >
            <img
              src={e.images[0]}
              alt={e.title}
              className="w-40 h-40 object-cover rounded-lg mb-3"
            />
            <h3 className="text-lg font-semibold text-gray-800 text-center mb-1">
              {e.title}
            </h3>
            <p className="text-sm text-gray-600 text-center line-clamp-3">
              {e.description}
            </p>
            <p className="mt-2 text-blue-600 font-medium">${e.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Useeffect;
