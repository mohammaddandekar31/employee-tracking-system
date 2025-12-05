import React from "react";

const Topbar = () => {
  return (
    <div className="w-full bg-white shadow-sm px-6 py-4 flex justify-between items-center">
      <h3 className="text-xl font-semibold">Dashboard</h3>

      <div className="flex items-center space-x-4">
        <div className="w-8 h-8 rounded-full bg-gray-300"></div>
        <p className="font-medium">Admin</p>
      </div>
    </div>
  );
};

export default Topbar;
