import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useEffect, useState } from "react";
import { fetchEmployees } from "../services/api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
const cityCoordinates = {
  Edinburgh: [55.9533, -3.1883],
  Tokyo: [35.6762, 139.6503],
  "San Francisco": [37.7749, -122.4194],
  "New York": [40.7128, -74.006],
  London: [51.5072, -0.1276],
  Singapore: [1.3521, 103.8198],
  Sidney: [-33.8688, 151.2093],
};

function CityMap() {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEmployees().then(setEmployees);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">
            🗺 Global Employee Distribution
          </h2>

          <button
            onClick={() => navigate("/list")}
            className="bg-purple-600 hover:bg-purple-700 px-5 py-2 rounded-xl transition shadow-md"
          >
            ← Back to Dashboard
          </button>
        </div>

        <div className="rounded-3xl overflow-hidden border border-purple-500/20 shadow-xl">
          <MapContainer
            center={[20, 0]}
            zoom={2}
            className="h-[600px] w-full"
          >
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {employees.map((emp, i) => {
              const coords = cityCoordinates[emp.city];
              if (!coords) return null;

              return (
                <Marker key={i} position={coords}>
                  <Popup>
                    <div className="text-black">
                      <strong>{emp.name}</strong>
                      <br />
                      {emp.position}
                      <br />
                      {emp.city}
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        </div>
      </div>
    </div>
  );
}

export default CityMap;