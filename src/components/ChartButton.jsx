import { useNavigate } from "react-router-dom";

function ChartButton({ label, route, color }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(route)}
      className={`px-5 py-2 rounded-md text-white font-semibold shadow-md hover:scale-105 transition duration-300 ${color}`}
    >
      {label}
    </button>
  );
}
export default ChartButton;