import { useLocation, useNavigate } from "react-router-dom";
import { useRef } from "react";
import Navbar from "../components/Navbar";

function DetailsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const employee = location.state;

  if (!employee) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="text-center">
          <h2 className="text-xl mb-4">No employee data found</h2>
          <button
            onClick={() => navigate("/list")}
            className="bg-purple-600 px-6 py-2 rounded-xl"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      videoRef.current.play();
    } catch (error) {
      alert("Camera access denied or not available.");
    }
  };

  const capture = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;

    if (!video.videoWidth || !video.videoHeight) {
      alert("Camera not ready yet!");
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const image = canvas.toDataURL("image/png");
    const stream = video.srcObject;
    if (stream) {
      const tracks = stream.getTracks();
      tracks.forEach((track) => track.stop());
    }

    navigate("/photo", { state: image });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white">
      <Navbar />

      <div className="max-w-4xl mx-auto p-10">
        <div className="bg-white/5 backdrop-blur-lg border border-purple-500/20 rounded-3xl p-8 shadow-xl">

          <h1 className="text-3xl font-bold mb-6">
            {employee.name}
          </h1>

          <div className="space-y-3 text-lg text-purple-200">
            <p> {employee.position}</p>
            <p> {employee.city}</p>
            <p> {employee.salary}</p>
            <p> Joined: {employee.joiningDate}</p>
          </div>

  
          <div className="mt-8 flex gap-4">
            <button
              onClick={startCamera}
              className="bg-purple-600 px-6 py-3 rounded-xl hover:bg-purple-700 transition shadow-md"
            >
              Start Camera
            </button>

            <button
              onClick={capture}
              className="bg-indigo-600 px-6 py-3 rounded-xl hover:bg-indigo-700 transition shadow-md"
            >
              Capture Photo
            </button>
          </div>
          <div className="mt-6">
            <video
              ref={videoRef}
              autoPlay
              className="rounded-xl w-80 border border-purple-400/30"
            ></video>

            <canvas ref={canvasRef} className="hidden"></canvas>
          </div>

        </div>
      </div>
    </div>
  );
}

export default DetailsPage;