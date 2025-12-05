import React from "react";

const StatsCard = ({ title, value, subtext }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <h4 className="text-gray-500 text-sm">{title}</h4>
      <h2 className="text-3xl font-bold mt-1">{value}</h2>
      <p className="text-gray-400 text-sm mt-1">{subtext}</p>
    </div>
  );
};

export default StatsCard;
