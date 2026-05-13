import React, { useState } from "react";
import axios from "axios";

export default function Form() {
     const [name, setName] = useState("");
     const [email, setEmail] = useState("");
     const [password, setPassword] = useState("");
     const [link, setLink] = useState("");
     const [image, setImage] = useState(null);
     const [message, setMessage] = useState("");
     const [darkMode, setDarkMode] = useState(true);

     const handleSubmit = async (e) => {
          e.preventDefault();

          const formData = new FormData();
          formData.append("name", name);
          formData.append("email", email);
          formData.append("password", password);
          formData.append("link", link);
          formData.append("image", image);

          try {
              const res = await axios.post(
     "https://onest-fullstack-project.onrender.com/api/users",
     formData,
     {
          headers: { "Content-Type": "multipart/form-data" },
     }
);
               setMessage(res.data.message || "User added successfully!");
          } catch (err) {
               console.error("AXIOS ERROR:", err);
               setMessage("Error saving data");
          }
     };

     return (
          <div
               className={`flex items-center justify-center min-h-screen transition-colors duration-500 ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
                    }`}
          >
               <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="absolute top-6 right-6 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg shadow hover:scale-105 transition-transform duration-300"
               >
                    {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
               </button>

               <form
                    onSubmit={handleSubmit}
                    className={`${darkMode ? "bg-gray-800" : "bg-white"
                         } p-8 rounded-2xl shadow-xl w-full max-w-md transition-colors duration-500`}
               >
                    <h2 className="text-2xl font-semibold mb-6 text-center">Add User</h2>

                    <input
                         type="text"
                         placeholder="Name"
                         onChange={(e) => setName(e.target.value)}
                         className="w-full p-3 mb-3 border border-gray-400 rounded bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                         required
                    />
                    <input
                         type="email"
                         placeholder="Email"
                         onChange={(e) => setEmail(e.target.value)}
                         className="w-full p-3 mb-3 border border-gray-400 rounded bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                         required
                    />
                    <input
                         type="password"
                         placeholder="Password"
                         onChange={(e) => setPassword(e.target.value)}
                         className="w-full p-3 mb-3 border border-gray-400 rounded bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                         required
                    />
                    <input
                         type="text"
                         placeholder="Link (optional)"
                         onChange={(e) => setLink(e.target.value)}
                         className="w-full p-3 mb-3 border border-gray-400 rounded bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                         type="file"
                         onChange={(e) => setImage(e.target.files[0])}
                         className="w-full p-3 mb-4 border border-gray-400 rounded bg-transparent focus:outline-none"
                    />

                    <button
                         type="submit"
                         className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-lg transition-all duration-300"
                    >
                         Submit
                    </button>

                    {message && (
                         <p
                              className={`mt-4 text-center text-sm ${message.includes("Error") ? "text-red-400" : "text-green-400"
                                   }`}
                         >
                              {message}
                         </p>
                    )}
               </form>
          </div>
     );
}



