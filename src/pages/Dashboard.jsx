import React from "react";
import StatsCard from "../components/StatsCard";
import AttendanceChart from "../components/AttendanceChart";
import EmployeeList from "../components/EmployeeList";

const Dashboard = () => {
  return (
    <div className="p-6 space-y-6">

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard title="Total Employees" value="120" subtext="Across all departments" />
        <StatsCard title="On Time" value="85" subtext="Today" />
        <StatsCard title="Late" value="18" subtext="Today" />
      </div>

      {/* Chart + Employee List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-2">
          <AttendanceChart />
        </div>

        <EmployeeList />
      </div>
    </div>
  );
};

export default Dashboard;
