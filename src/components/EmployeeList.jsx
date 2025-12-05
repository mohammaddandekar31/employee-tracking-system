import React from "react";

const employees = [
  { name: "Brett Johnson", role: "UI Designer", status: "Late", time: "9:18 AM" },
  { name: "Rhodes Peter", role: "Developer", status: "Late", time: "9:05 AM" },
  { name: "Emily Butler", role: "Data Scientist", status: "On-time", time: "8:55 AM" },
];

const EmployeeList = () => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm h-full">
      <h3 className="font-bold text-lg mb-3">Employee Status</h3>

      <div className="space-y-3">
        {employees.map((emp, i) => (
          <div key={i} className="flex justify-between items-center p-3 border rounded-xl">
            <div>
              <p className="font-semibold">{emp.name}</p>
              <p className="text-gray-500 text-sm">{emp.role}</p>
            </div>

            <span
              className={`px-3 py-1 text-xs rounded-full ${
                emp.status === "Late" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
              }`}
            >
              {emp.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeeList;
