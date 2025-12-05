import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", ontime: 85, late: 30 },
  { day: "Tue", ontime: 92, late: 20 },
  { day: "Wed", ontime: 76, late: 38 },
  { day: "Thu", ontime: 110, late: 25 },
  { day: "Fri", ontime: 95, late: 33 },
];

const AttendanceChart = () => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <h3 className="text-lg font-bold mb-4">Attendance Status</h3>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="ontime" fill="#4b7bff" />
          <Bar dataKey="late" fill="#6ed1ff" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AttendanceChart;
