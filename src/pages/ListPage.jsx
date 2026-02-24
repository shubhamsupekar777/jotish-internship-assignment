import { useEffect, useState } from "react";
import { fetchEmployees } from "../services/api";
import Navbar from "../components/Navbar";
import EmployeeCard from "../components/EmployeeCard";
import ChartButton from "../components/ChartButton";

function ListPage() {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

 useEffect(() => {
  const loadData = async () => {
    try {
      const data = await fetchEmployees();
      const first20 = data.slice(0, 20);
      setEmployees(first20);
      setFilteredEmployees(first20);
    } catch (err) {
      setError("Failed to load employee data.");
    } finally {
      setLoading(false);
    }
  };
  loadData();
}, []);

  useEffect(() => {
    const result = employees.filter(
      (emp) =>
        emp.name.toLowerCase().includes(search.toLowerCase()) ||
        emp.city.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredEmployees(result);
  }, [search, employees]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto p-8">

        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">
        Employee Insights
          </h2>

          <input
            type="text"
            placeholder="Search..."
            className="mt-4 md:mt-0 px-4 py-2 rounded-xl bg-white/10 border border-purple-400/30 focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

   <div className="flex gap-4 mb-10">
          <ChartButton
            label="Salary Analytics"
            route="/chart"
            color="bg-purple-600 hover:bg-purple-700"
          />
       <ChartButton
           label="City Distribution"
            route="/map"
            color="bg-indigo-600 hover:bg-indigo-700"
          />
        </div>

        {error && (
  <p className="text-red-400 text-center">{error}</p>
)}
     {loading ? (
          <p className="text-center text-purple-300">Loading data...</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {filteredEmployees.map((emp, index) => (
              <EmployeeCard
                key={index}
                employee={emp}
                index={index}
              />
            ))}
          </div>

          
        )}
      </div>
      {!loading && filteredEmployees.length === 0 && (
  <p className="text-center text-purple-300">
    No employees found.
  </p>
)}
    </div>
  );
}

export default ListPage;