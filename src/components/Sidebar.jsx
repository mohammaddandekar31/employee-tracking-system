import React from "react";

const Sidebar = () => {
  return (
    <div className="w-64 bg-white h-screen shadow-md p-5 flex flex-col">
      <h2 className="text-xl font-bold mb-8">Logo</h2>

      <ul className="space-y-4 text-gray-700">
        <li className="font-medium hover:text-blue-600 cursor-pointer">Dashboard</li>
        <li className="font-medium hover:text-blue-600 cursor-pointer">Employees</li>
        <li className="font-medium hover:text-blue-600 cursor-pointer">Attendance</li>
        <li className="font-medium hover:text-blue-600 cursor-pointer">Reports</li>
        <li className="font-medium hover:text-blue-600 cursor-pointer">Settings</li>
      </ul>
    </div>
  );
};

export default Sidebar;
