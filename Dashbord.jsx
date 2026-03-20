import React from "react";
import StudentChart from "../Component/Studentchart";

const Dashboard = () => {
  return (
    <div className="min-h-screen flex bg-gray-100">
      <div className="flex-1 flex flex-col">
        <main className="p-6">
          <h3 className="text-lg font-bold text-gray-700 mb-4">
            Welcome to your dashboard!
          </h3>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white p-4 rounded-lg shadow hover:shadow-md">
              <h4 className="text-gray-800 font-semibold">Total Students</h4>
              <p className="text-2xl font-bold text-indigo-600 mt-2">120</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow hover:shadow-md">
              <h4 className="text-gray-800 font-semibold">Average Salary</h4>
              <p className="text-2xl font-bold text-indigo-600 mt-2">₹35,000</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow hover:shadow-md">
              <h4 className="text-gray-800 font-semibold">New Registrations</h4>
              <p className="text-2xl font-bold text-indigo-600 mt-2">15</p>
            </div>
          </div>

          {/* Chart */}
          <div className="bg-white p-6 rounded-lg shadow w-full flex items-center justify-center">
              <StudentChart />
          </div>

        </main>
      </div>
    </div>
  );
};

export default Dashboard;