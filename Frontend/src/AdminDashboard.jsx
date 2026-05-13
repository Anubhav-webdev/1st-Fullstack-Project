import { useEffect, useState } from "react";

export default function AdminDashboard() {
     const [data, setData] = useState(null);
     const [darkMode, setDarkMode] = useState(true); // toggle night mode

     useEffect(() => {
          fetch("https://onest-fullstack-project.onrender.com/api/users/all", {
               headers: {
                    "x-admin-key": "123789", // simple admin key
               },
          })
               .then(res => res.json())
               .then(setData)
               .catch(err => console.error("Error loading dashboard:", err));
     }, []);

     if (!data) return <p className="text-center text-gray-400 mt-10">Loading dashboard...</p>;

     return (
          <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"} min-h-screen transition-colors duration-500`}>
               <div className="p-6 flex justify-between items-center border-b border-gray-600">
                    <h1 className="text-3xl font-semibold">Admin Dashboard</h1>
                    <button
                         onClick={() => setDarkMode(!darkMode)}
                         className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg shadow-md hover:scale-105 transition-transform duration-300"
                    >
                         {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
                    </button>
               </div>

               <div className="p-6">
                    <h3 className="text-xl mb-6 font-medium">
                         Total Users: <span className="font-bold text-cyan-400">{data.totalUsers}</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                         {data.users.map(user => (
                              <div
                                   key={user._id}
                                   className={`rounded-2xl overflow-hidden shadow-lg transform transition-all duration-300 hover:scale-105 
                                   ${darkMode ? "bg-gray-800 hover:bg-gray-700" : "bg-white hover:bg-gray-200"}`}
                              >
                                   <img
                                        src={`https://onest-fullstack-project.onrender.com${encodeURI(user.image)}`}
                                        alt={user.name}
                                        className="w-20 h-20 rounded-full object-cover mx-auto mb-2"
                                   />
                                   <img
                                        src={`https://onest-fullstack-project.onrender.com/${user.image}`}

                                        alt={user.name}
                                        className="w-full h-40 object-cover"
                                   />
                                   <div className="p-4 text-center">
                                        <h4 className="text-lg font-semibold">{user.name}</h4>
                                        <p className="text-sm text-gray-400">{user.email}</p>
                                   </div>
                              </div>
                         ))}
                    </div>
               </div>
          </div>
     );
}
