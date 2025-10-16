import { useEffect, useState } from "react";

const Useeffect = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchproduct = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://dummyjson.com/products?limit=50");
      const data = await res.json();
      setProducts(data.products);
    } catch (error) {
      console.log("Something Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchproduct();
  }, []);

  // Skeleton Loader
  const ProductSkeleton = () => (
    <div className="w-64 p-5 rounded-xl bg-white animate-pulse shadow-md">
      <div className="w-full h-40 bg-gray-300 rounded mb-4"></div>
      <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
      <div className="h-3 bg-gray-300 rounded w-full mb-1"></div>
      <div className="h-3 bg-gray-300 rounded w-2/3 mb-4"></div>
      <div className="flex gap-2 mt-2">
        <div className="w-1/2 h-8 bg-gray-300 rounded"></div>
        <div className="w-1/2 h-8 bg-gray-300 rounded"></div>
      </div>
    </div>
  );

  return (
    <>
      {/* Header */}
      <div className="bg-amber-500 p-10 text-center rounded-b-3xl shadow-lg">
        <h1 className="text-2xl font-bold text-white">Product Showcase</h1>
        <p className="text-white/90 mt-1">UseEffect with API + Styled Cards</p>
      </div>

      {/* Product Grid */}
      <div className="p-10 bg-amber-100 min-h-screen flex flex-wrap justify-center gap-8">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <ProductSkeleton key={i} />)
          : products.map((product, i) => (
              <div
                key={i}
                className="w-64 bg-white rounded-2xl shadow-lg overflow-hidden transform transition hover:scale-105 hover:shadow-2xl"
              >
                <img
                  src={product.images?.[0]}
                  alt={product.title}
                  className="w-full h-40 object-cover"
                />
                <div className="p-5 flex flex-col h-full">
                  {/* Title */}
                  <h2 className="font-semibold text-lg mb-1">
                    {product.title}
                  </h2>

                  {/* Category */}
                  <p className="text-sm text-gray-500 mb-2">
                    {product.category}
                  </p>

                  {/* Price */}
                  <p className="font-bold text-indigo-600 mb-4">
                    ${product.price}
                  </p>

                  {/* Buttons */}
                  <div className="flex gap-2 mb-2">
                    <button className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
                      Add to Cart
                    </button>
                    <button className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition">
                      Wishlist
                    </button>
                  </div>
                  <button className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-lg py-2 hover:from-purple-600 hover:to-pink-600 transition">
                    Buy Now 🛒
                  </button>
                </div>
              </div>
            ))}
      </div>
    </>
  );
};

export default Useeffect;
