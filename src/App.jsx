
import React, { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState("");

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">

      <div className="bg-white border border-gray-200 w-full max-w-md p-8 rounded-2xl shadow-xl">

        <h1 className="text-2xl font-bold text-gray-800 text-center">
          Counter App
        </h1>

        <p className="text-gray-500 text-center text-sm mt-2">
          Simple counting, clean interface.
        </p>

        <div className="my-10 text-center">
          <p className="text-sm text-gray-500 font-semibold">
            CURRENT COUNT
          </p>

          <h1 className="text-7xl font-bold text-gray-900 mt-3">
            {count}
          </h1>
        </div>

        <div className="bg-orange-50 p-4 rounded-xl">
          <p className="text-sm font-semibold text-orange-800 mb-2">
            Set Starting Value
          </p>

          <div className="flex gap-2">
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter number"
              className="w-full p-3 rounded-lg border border-orange-200 outline-none focus:border-orange-500"
            />

            <button
              onClick={() => setCount(Number(inputValue) || 0)}
              className="bg-orange-600 text-white px-5 rounded-lg hover:bg-orange-700"
            >
              Set
            </button>
          </div>
        </div>

        <p className="text-xs font-semibold text-gray-500 mt-7 mb-3">
          CONTROLS
        </p>

        <div className="grid grid-cols-3 gap-3">

          <button
            onClick={() => setCount( count - 1)}
            className="bg-red-200 text-black p-3 rounded-xl font-semibold hover:bg-red-500 transition"
          >
            − 1
            <span className="block text-xs font-normal">Decrease</span>
          </button>

          <button
            onClick={() => setCount( count + 1)}
            className="bg-green-300 text-black p-3 rounded-xl font-semibold hover:bg-green-600 transition"
          >
            + 1
            <span className="block text-xs font-normal">Increase</span>
          </button>

          <button
            onClick={() => setCount(count + 5)}
            className="bg-blue-200 text-black p-3 rounded-xl font-semibold hover:bg-blue-400 transition"
          >
            + 5
            <span className="block text-xs font-normal">Increase</span>
          </button>

        </div>

        <button
          onClick={() => {
            setCount(0);
            setInputValue("");
          }}
          className="w-full mt-5 border border-gray-400 p-2 rounded-lg text-gray-600 hover:bg-gray-200 transition"
        >
          Reset Counter
        </button>

      </div>
    </div>
  );
};

export default App;
