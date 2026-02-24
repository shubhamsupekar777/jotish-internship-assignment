import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="bg-gradient-to-r from-[#0f0c29] via-[#302b63] to-[#24243e] shadow-lg border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <h1
          onClick={() => navigate("/list")}
          className="text-2xl font-bold text-white cursor-pointer tracking-wide"
        >
           Jotish Dashboard
        </h1>
        <button
          onClick={handleLogout}
          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-xl transition duration-300 shadow-md"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;