import { useState } from "react";
import axios from "axios";

export default function SearchUser() {
     const [name, setName] = useState("");
     const [password, setPassword] = useState("");
     const [user, setUser] = useState(null);
     const [usersList, setUsersList] = useState([]);
     const [message, setMessage] = useState("");
     const [darkMode, setDarkMode] = useState(true);

     const handleSearch = async (e) => {
          e.preventDefault();

          if (name === "admin" && password === "123789") {
               try {
                    const res = await axios.get("https://onest-fullstack-project.onrender.com/api/users/all", {
                         headers: { "x-admin-key": "123789" },
                    });
                    setUsersList(res.data.users);
                    setUser(null);
                    setMessage("");
               } catch (err) {
                    console.error("Error fetching admin data:", err);
                    setMessage("Failed to load dashboard");
               }
               return;
          }

          try {
               const res = await axios.post("https://onest-fullstack-project.onrender.com/api/users/search", {
                    name,
                    password,
               });
               setUser(res.data);
               setUsersList([]);
               setMessage("");
          } catch (err) {
     console.error(err);
     setMessage("Server error / Network issue");
}
     };

     return (
          <div
               className={`flex flex-col items-center justify-center min-h-screen transition-colors duration-500 ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
                    }`}
          >
               {/* Toggle Button */}
               <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="absolute top-6 right-6 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg shadow hover:scale-105 transition-transform duration-300"
               >
                    {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
               </button>

               <form
                    onSubmit={handleSearch}
                    className={`${darkMode ? "bg-gray-800" : "bg-white"
                         } p-6 rounded-2xl shadow-lg w-80 mb-6 transition-colors duration-300`}
               >
                    <h2 className="text-2xl font-semibold mb-4 text-center">
                         Search User / Admin
                    </h2>

                    <input
                         type="text"
                         placeholder="Enter name"
                         value={name}
                         onChange={(e) => setName(e.target.value)}
                         className="w-full p-2 border border-gray-400 rounded mb-3 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                         required
                    />
                    <input
                         type="password"
                         placeholder="Enter password"
                         value={password}
                         onChange={(e) => setPassword(e.target.value)}
                         className="w-full p-2 border border-gray-400 rounded mb-3 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                         required
                    />
                    <button
                         type="submit"
                         className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition-all duration-300"
                    >
                         Search
                    </button>
               </form>

               {message && <p className="text-red-400 mb-4">{message}</p>}

               {/* ✅ Normal User Card */}
               {user && (
                    <div
                         className={`${darkMode ? "bg-gray-800" : "bg-white"
                              } shadow-lg rounded-xl p-5 w-80 text-center transition-colors duration-300`}
                    >
                         {user.image && (
                              <img
                                   src={`https://onest-fullstack-project.onrender.com${user.image}`}
                                   alt={user.name}
                                   className="w-32 h-32 rounded-full object-cover mx-auto mb-3"
                              />
                         )}
                         <h3 className="text-lg font-bold">{user.name}</h3>
                         <p className="text-gray-400">{user.email}</p>
                         {user.link && (
                              <a
                                   href={user.link}
                                   target="_blank"
                                   rel="noopener noreferrer"
                                   className="text-blue-400 hover:underline mt-2 block"
                              >
                                   Visit Link
                              </a>
                         )}
                    </div>
               )}

               {/* ✅ Admin Dashboard */}
               {usersList.length > 0 && (
                    <div
                         className={`${darkMode ? "bg-gray-800" : "bg-white"
                              } p-6 rounded-xl shadow-lg w-[90%] max-w-3xl transition-colors duration-300`}
                    >
                         <h2 className="text-2xl font-bold mb-4 text-center text-blue-400">
                              Admin Dashboard
                         </h2>
                         <h3 className="mb-3 text-center text-gray-300">
                              Total Users: {usersList.length}
                         </h3>

                         <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                              {usersList.map((user) => (
                                   <div
                                        key={user._id}
                                        className={`p-3 rounded-lg shadow text-center ${darkMode
                                             ? "bg-gray-700 hover:bg-gray-600"
                                             : "bg-gray-100 hover:bg-gray-200"
                                             } transition-colors duration-300`}
                                   >
                                        {user.image && (
                                             <img
                                                  src={`https://onest-fullstack-project.onrender.com${user.image}`}
                                                  alt={user.name}
                                                  className="w-20 h-20 rounded-full object-cover mx-auto mb-2"
                                             />
                                        )}
                                        <h4 className="font-semibold">{user.name}</h4>
                                        <p className="text-sm text-gray-400">{user.email}</p>
                                   </div>
                              ))}
                         </div>
                    </div>
               )}
          </div>
     );
}
