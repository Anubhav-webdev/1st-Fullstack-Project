import { useState } from "react";
import Form from "./components/Form";
import SearchUser from "./components/SearchUser.jsx";

export default function App() {
  const [showSearch, setShowSearch] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-start p-6 transition-colors duration-500 ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
        }`}
    >
      {/* Top Buttons */}
      <div className="flex justify-between w-full max-w-3xl mb-6">
        <button
          onClick={() => setShowSearch(!showSearch)}
          className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-5 py-2 rounded-lg shadow hover:scale-105 transition-transform duration-300"
        >
          {showSearch ? "➕ Go to Add User" : "🔍 Go to Search Page"}
        </button>


      </div>

      {/* Switch between Components */}
      <div className="w-full max-w-3xl">
        {showSearch ? <SearchUser /> : <Form />}
      </div>
    </div>
  );
}
