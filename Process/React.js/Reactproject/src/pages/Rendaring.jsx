const Rendaring = () => {
  // Object Rendering
  const user = { name: "Selladurai", age: 21, member: true };

  // Array Rendering
  const fruits = ["Guava", "Mango", "Banana"];

  // Enum Simulation (role types)
  const Roles = Object.freeze({
    ADMIN: "Admin",
    USER: "User",
    GUEST: "Guest",
  });

  const currentRole = Roles.USER;

  // Destructuring
  const { name: userName, age: userAge, member } = user;

  // Function for Greeting (inline)
  const Greeting = (name = "Brother") => {
    return (
      <h2 className="text-xl font-semibold text-indigo-600">
        How are you {name}?
      </h2>
    );
  };

  // Hobbies (array of objects)
  const hobbies = [
    { id: 1, title: "Coding 💻", level: "Advanced" },
    { id: 2, title: "Gaming 🎮", level: "Intermediate" },
    { id: 3, title: "Traveling ✈️", level: "Beginner" },
  ];

  // Single Return
  return (
    <>
      <div className="flex flex-col items-center justify-center bg-gray-100 text-gray-800 p-6">
        <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-lg text-center">
          {/* Object Rendering */}
          <h1 className="text-2xl font-bold text-gray-900">
            {userName} <span className="text-gray-600">({userAge})</span>
          </h1>

          {/* Conditional Rendering */}
          <p className="mt-2 text-sm">
            {member ? (
              <span className="text-green-600 font-medium">
                ✅ You are a Member
              </span>
            ) : (
              <span className="text-red-600 font-medium">❌ Not a Member</span>
            )}
          </p>

          {/* Optional Rendering */}
          {userAge > 18 && (
            <p className="mt-1 text-blue-500 font-medium">
              Eligible for voting 🗳️
            </p>
          )}

          {/* Enum Example */}
          <p className="mt-2 text-purple-600 font-medium">
            Current Role:{" "}
            <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 font-semibold">
              {currentRole}
            </span>
          </p>

          {/* Array Rendering */}
          <h3 className="mt-4 text-lg font-semibold text-indigo-700">
            Favorite Fruits:
          </h3>
          <ul className="list-disc list-inside text-left mt-2 space-y-1">
            {fruits.map((f, i) => (
              <li key={i} className="text-gray-700">
                {f}
              </li>
            ))}
          </ul>

          {/* Hobbies Section */}
          <h3 className="mt-6 text-lg font-semibold text-pink-600">
            My Hobbies:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
            {hobbies.map((hobby) => (
              <div
                key={hobby.id}
                className="p-3 rounded-xl border bg-gray-50 hover:bg-gray-100 transition shadow-sm"
              >
                <p className="font-medium text-gray-800">{hobby.title}</p>
                <p className="text-xs text-gray-500">{hobby.level}</p>
              </div>
            ))}
          </div>

          {/* Greeting Calls */}
          <div className="mt-4 space-y-1">
            {Greeting()}
            {Greeting("Bro")}
          </div>

          {/* Template Literals */}
          <p className="mt-3 text-gray-600 italic">
            {`My name is ${userName}, I am ${userAge} years old, and my current role is ${currentRole}.`}
          </p>
        </div>
      </div>
    </>
  );
};

export default Rendaring;
