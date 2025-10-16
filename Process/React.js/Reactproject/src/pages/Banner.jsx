const Banner = () => {
  return (
    <section className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white py-20 px-6 rounded-2xl shadow-lg m-6">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          Welcome to My React Router App 🚀
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl font-medium opacity-90">
          Build modern SPAs with smooth navigation using React Router and
          Tailwind CSS.
        </p>

        {/* Buttons */}
        <div className="flex justify-center space-x-4 pt-4">
          <button className="px-6 py-3 rounded-lg bg-white text-blue-600 font-semibold hover:bg-gray-100 transition">
            Get Started
          </button>
          <button className="px-6 py-3 rounded-lg bg-blue-700 font-semibold hover:bg-blue-800 transition">
            Learn More
          </button>
        </div>

        {/* Extra Content */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10">
          <div className="p-6 bg-white/20 rounded-xl backdrop-blur-md">
            <h3 className="text-xl font-bold">⚡ Fast Routing</h3>
            <p className="text-sm opacity-80 mt-2">
              Navigate between pages instantly without reload.
            </p>
          </div>
          <div className="p-6 bg-white/20 rounded-xl backdrop-blur-md">
            <h3 className="text-xl font-bold">🎨 Tailwind Design</h3>
            <p className="text-sm opacity-80 mt-2">
              Clean, responsive, and modern UI components.
            </p>
          </div>
          <div className="p-6 bg-white/20 rounded-xl backdrop-blur-md">
            <h3 className="text-xl font-bold">🚀 Easy Setup</h3>
            <p className="text-sm opacity-80 mt-2">
              Plug & play router system for your React projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
