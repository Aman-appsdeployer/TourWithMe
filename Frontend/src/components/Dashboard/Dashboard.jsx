
import { LogOut } from "lucide-react"; // Import logout icon from lucide-react
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Import navigate for redirection

// Importing images correctly
import tour1 from "../../assets/images/tour1.jpeg";
import tour2 from "../../assets/images/tour2.jpeg";
import tour3 from "../../assets/images/tour3.jpeg";

const Dashboard = () => {
  const [userName, setUserName] = useState(""); // State for storing the user name
  const navigate = useNavigate(); // Initialize navigate function

  useEffect(() => {
    // Check localStorage for user name
    const storedName = localStorage.getItem("user_name");
    if (storedName) {
      setUserName(storedName); // Set the stored name if available
    } else {
      setUserName("Guest"); // If no name in localStorage, default to Guest
    }

    document.title = "Virtual Tour | Dashboard"; // Set the document title
  }, []);

  const handleLogout = () => {
    // Clear the user name from localStorage and navigate to the login page
    localStorage.removeItem("user_name"); // Remove user name from localStorage
    navigate("/login"); // Redirect to the login page
  };

  return (
    <div className="min-h-screen flex items-center justify-center sm:ml-0 bg-gray-50">
      <div className="w-full max-w-6xl p-8 bg-white rounded-xl shadow-xl text-center relative">
        {/* Logout Icon */}
        <div
          className="absolute top-4 right-4 cursor-pointer"
          onClick={handleLogout}
        >
          <LogOut size={24} color="#003366" />
        </div>

        {/* Dashboard Welcome Text */}
        <h1 className="text-4xl font-bold text-[#003366] mb-4 mt-20">
          Welcome to the Virtual Tour Dashboard, {Name}!
        </h1>
        <p className="text-lg text-gray-700 mb-6">
          Manage and explore your virtual tours. Check insights, upload new content, and more.
        </p>

        {/* Dashboard Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-8">
          <div className="bg-blue-500 text-white p-6 rounded-lg shadow-lg hover:scale-105 transition-transform cursor-pointer">
            <h2 className="text-2xl font-semibold">Explore the Tour</h2>
            <p className="mt-2">Start your virtual tour journey here. Explore various locations and content.</p>
          </div>
          <div className="bg-green-500 text-white p-6 rounded-lg shadow-lg hover:scale-105 transition-transform cursor-pointer">
            <h2 className="text-2xl font-semibold">Manage Content</h2>
            <p className="mt-2">Upload and organize your virtual tour content. Keep everything up to date!</p>
          </div>
          <div className="bg-yellow-500 text-white p-6 rounded-lg shadow-lg hover:scale-105 transition-transform cursor-pointer">
            <h2 className="text-2xl font-semibold">Tour Analytics</h2>
            <p className="mt-2">View insights and analytics to track the performance of your tours.</p>
          </div>
          <div className="bg-purple-500 text-white p-6 rounded-lg shadow-lg hover:scale-105 transition-transform cursor-pointer">
            <h2 className="text-2xl font-semibold">User Engagement</h2>
            <p className="mt-2">Interact with users, gather feedback, and enhance the tour experience.</p>
          </div>
        </div>

        {/* Featured Tour Images */}
        <div className="mb-8">
          <h2 className="text-3xl font-semibold text-[#003366] mb-4">Featured Tour Images</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <img src={tour1} alt="Tour 1" className="w-full h-64 object-cover rounded-lg shadow-lg" />
            <img src={tour2} alt="Tour 2" className="w-full h-64 object-cover rounded-lg shadow-lg" />
            <img src={tour3} alt="Tour 3" className="w-full h-64 object-cover rounded-lg shadow-lg" />
          </div>
        </div>

        {/* Quick Insights */}
        <div className="mt-8">
          <h2 className="text-3xl font-semibold text-[#003366] mb-4">Quick Insights</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="bg-gray-100 p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold">Total Tours</h3>
              <p className="text-xl">15</p>
            </div>
            <div className="bg-gray-100 p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold">Active Users</h3>
              <p className="text-xl">120</p>
            </div>
            <div className="bg-gray-100 p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold">Content Updates</h3>
              <p className="text-xl">8</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;





