import { useEffect, useState } from "react";
import { fetchEmployees } from "../services/api";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import Navbar from "../components/Navbar";

function SalaryChart() {
  const [data, setData] = useState([]);
  const navigate = useNavigate(); // 

  useEffect(() => {
    const loadData = async () => {
      const res = await fetchEmployees();

      const cleanData = res.slice(0, 10).map((emp) => ({
        name: emp.name,
        salary: parseInt(emp.salary.replace(/[$,]/g, "")) || 0,
      }));

      setData(cleanData);
    };

    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto p-10">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">
             Salary Analytics
          </h2>

          <button
            onClick={() => navigate("/list")}
            className="bg-purple-600 hover:bg-purple-700 px-5 py-2 rounded-xl transition shadow-md"
          >
            ← Back to Dashboard
          </button>
        </div>
        <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-purple-500/20 shadow-xl h-[500px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#555" />
              <XAxis dataKey="name" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Bar
                dataKey="salary"
                fill="#8b5cf6"
                radius={[10, 10, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default SalaryChart;