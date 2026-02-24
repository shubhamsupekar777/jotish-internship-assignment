import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function PhotoResult() {
  const location = useLocation();
  const navigate = useNavigate();
  const image = location.state;

  if (!image) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
        <h2 className="text-xl mb-4">No image found</h2>
        <button
          onClick={() => navigate("/list")}
          className="bg-purple-600 px-6 py-2 rounded-xl"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white">
      <Navbar />

      <div className="flex flex-col items-center p-10">
        <h1 className="text-3xl font-bold mb-6">📸 Captured Photo</h1>

        <div className="bg-white/5 p-6 rounded-3xl border border-purple-500/20 shadow-xl">
          <img
            src={image}
            alt="Captured"
            className="rounded-xl w-80"
          />
        </div>

        <button
          onClick={() => navigate("/list")}
          className="mt-6 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl transition"
        >
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default PhotoResult;