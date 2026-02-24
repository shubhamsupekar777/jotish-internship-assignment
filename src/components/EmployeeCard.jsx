import { useNavigate } from "react-router-dom";

function EmployeeCard({ employee, index }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/details/${index}`, { state: employee })}
      className="backdrop-blur-lg bg-white/5 border border-purple-500/20 rounded-2xl p-6 shadow-lg hover:scale-105 hover:shadow-purple-500/20 transition duration-300 cursor-pointer"
    >
      <h3 className="text-xl font-bold text-white mb-2">
        {employee.name}
      </h3>

      <p className="text-purple-300 text-sm mb-1">
         {employee.position}
      </p>

      <p className="text-gray-300 text-sm">
       {employee.city}
      </p>

      <div className="mt-4 text-purple-400 font-semibold text-lg">
        {employee.salary}
      </div>
    </div>
  );
}

export default EmployeeCard;