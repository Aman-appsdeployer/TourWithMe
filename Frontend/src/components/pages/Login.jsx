import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setMessage("Please enter both email and password.");
      return;
    }

    try {
      const response = await axios.post("http://127.0.0.1:8000/login", formData);

      if (response.data.redirect) {
        setMessage(response.data.message);
        setFormData({ email: "", password: "" });

        // Store user info in localStorage
        localStorage.setItem("user_name", response.data.user_name);
        localStorage.setItem("token", response.data.token); // if backend returns token

        setTimeout(() => {
          navigate(response.data.redirect);
        }, 1000);
      }
    } catch (error) {
      if (error.response) {
        setMessage(error.response.data.detail || "Invalid email or password.");
      } else {
        setMessage("An error occurred while connecting to the server.");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6">Login</h1>

        {message && (
          <div
            className={`mb-4 text-center ${
              message.toLowerCase().includes("successful") ? "text-green-600" : "text-red-600"
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-semibold mb-2">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              placeholder="Your email address"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-6 relative">
            <label htmlFor="password" className="block text-sm font-semibold mb-2">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              placeholder="Your password"
              required
            />
            <div
              className="absolute top-[38px] right-3 cursor-pointer text-gray-500"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2 px-4 bg-blue-500 text-white font-semibold rounded-md hover:bg-blue-600 transition-all"
          >
            Login
          </button>
        </form>

        <div className="mt-4 text-center">
          <p className="text-sm">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-500 hover:underline">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;








// import axios from "axios";
// import { Eye, EyeOff } from "lucide-react";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const [message, setMessage] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const navigate = useNavigate();

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (formData.email && formData.password) {
//       try {
//         const response = await axios.post("http://127.0.0.1:8000/login", formData);

//         if (response.data.redirect) {
//           setMessage(response.data.message);
//           setFormData({ email: "", password: "" });

//           // Store the user name in localStorage or state
//           localStorage.setItem("user_name", response.data.user_name); // Store user's name

//           setTimeout(() => {
//             navigate(response.data.redirect);
//           }, 1000);
//         }
//       } catch (error) {
//         if (error.response) {
//           setMessage(error.response.data.detail || "Invalid email or password.");
//         } else {
//           setMessage("An error occurred while connecting to the server.");
//         }
//       }
//     } else {
//       setMessage("Please enter both email and password.");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50">
//       <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg">
//         <h1 className="text-3xl font-bold text-center mb-6">Login</h1>

//         {message && (
//           <div
//             className={`mb-4 text-center ${
//               message.toLowerCase().includes("successful")
//                 ? "text-green-600"
//                 : "text-red-600"
//             }`}
//           >
//             {message}
//           </div>
//         )}

//         <form onSubmit={handleSubmit}>
//           <div className="mb-4">
//             <label htmlFor="email" className="block text-sm font-semibold mb-2">
//               Email
//             </label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               value={formData.email}
//               onChange={handleInputChange}
//               className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//               placeholder="Your email address"
//               required
//             />
//           </div>

//           <div className="mb-6 relative">
//             <label htmlFor="password" className="block text-sm font-semibold mb-2">
//               Password
//             </label>
//             <input
//               type={showPassword ? "text" : "password"}
//               id="password"
//               name="password"
//               value={formData.password}
//               onChange={handleInputChange}
//               className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//               placeholder="Your password"
//               required
//             />
//             <div
//               className="absolute top-[38px] right-3 cursor-pointer text-gray-500"
//               onClick={() => setShowPassword((prev) => !prev)}
//             >
//               {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//             </div>
//           </div>

//           <button
//             type="submit"
//             className="w-full py-2 px-4 bg-blue-500 text-white font-semibold rounded-md hover:bg-blue-600 transition-all"
//           >
//             Login
//           </button>
//         </form>

//         <div className="mt-4 text-center">
//           <p className="text-sm">
//             Don't have an account?{" "}
//             <a href="/register" className="text-blue-500 hover:underline">
//               Register here
//             </a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;






