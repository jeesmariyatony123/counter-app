import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((preCount) => preCount + 1);
  };

  const handleDecrement = () => {
    setCount((prevCount) => (prevCount > 0 ? prevCount - 1 : 0));
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96 text-center">
        <h1 className="text-3xl font-bold mb-2">Counter App</h1>
        <p className="text-gray-500 mb-8">A simple counter application</p>

        <div className="bg-gray-50 rounded-xl p-6 mb-6">
          <p className="text-sm text-gray-500 mb-2">Current Count</p>
          <h2 className="text-6xl font-bold text-blue-600">{count}</h2>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={handleDecrement}
            disabled={count === 0}
            className={`py-3 rounded-lg font-medium text-white ${
              count === 0
                ? "bg-red-300 cursor-not-allowed"
                : "bg-red-500 hover:bg-red-600"
            }`}
          >
            -1
          </button>

          <button
            onClick={handleReset}
            disabled={count === 0}
            className={`py-3 rounded-lg font-medium text-white ${
              count === 0
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-gray-500 hover:bg-gray-600"
            }`}
          >
            Reset
          </button>

          <button
            onClick={handleIncrement}
            className="bg-green-500 text-white py-3 rounded-lg font-medium hover:bg-green-600"
          >
            +1
          </button>
        </div>

        <div className="mt-6 text-sm text-gray-500">
          <p>Minimum: 0</p>
          <p>Maximum: 100</p>
        </div>
      </div>
    </div>
  );
}

// ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAnQ+D9RtwiNqnMi0YhongvyXCqaScVrNJjU2BbvkIEu jeestony123@gmail.com
