import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username.trim() === "testuser" && password.trim() === "Test123") {
      login();
      navigate("/list");
    } else {
      setError("Invalid username or password");
    }
  };

  const handleKeyPress = (e) => {
  if (e.key === "Enter") {
    handleLogin();
  }
};

  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
      <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:40px_40px] opacity-20"></div>
      <div className="relative backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-10 w-96">

        <h2 className="text-3xl font-bold text-center text-white mb-2">
           Jotish Portal
        </h2>
        <p className="text-center text-purple-200 text-sm mb-6">
          Align your data with the stars 
        </p>
        <div className="mb-4">
          <input
            type="text"
            placeholder="Username"
            className="w-full px-4 py-3 rounded-xl bg-white/90 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="mb-4 relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl bg-white/90 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={handleKeyPress}
          />

          <span
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-3 cursor-pointer text-gray-600 text-sm"
          >
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>
        {error && (
          <p className="text-red-300 text-sm mb-4 text-center">
            {error}
          </p>
        )}

<button
  onClick={handleLogin}
  disabled={!username || !password}
  className={`w-full py-3 rounded-xl font-semibold transition duration-300 shadow-lg ${
    username && password
      ? "bg-gradient-to-r from-purple-500 to-indigo-500 hover:scale-105 text-white"
      : "bg-gray-400 cursor-not-allowed text-gray-200"
  }`}
>
  Login
</button>

      </div>
    </div>
  );
}

export default Login;