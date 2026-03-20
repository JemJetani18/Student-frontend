import { useState } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import StudentChart from "../Component/Studentchart";

export default function Layout() {
  const [open, setOpen] = useState(true); // sidebar open by default
  const navigate = useNavigate();

  return (
    <div className="flex h-fit bg-gray-100">
      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full bg-blue-600 text-white w-64 transform ${
          open ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out`}
      >
        <div className="p-4 text-xl font-bold border-b border-blue-400">
        🙂 Sidebar
        </div>
        <ul className="p-4 space-y-2">
          <li
            className="hover:bg-blue-500 p-2 cursor-pointer rounded"
            onClick={() => navigate("/")}
          >
            Dashboard
          </li>
          <li
            className="hover:bg-blue-500 p-2 cursor-pointer rounded"
            onClick={() => navigate("/profile")}
          >
            Profile
          </li>
          <li
            className="hover:bg-blue-500 p-2 cursor-pointer rounded"
            onClick={() => navigate("/settings")}
          >
            Settings
          </li>
          <li
            className="hover:bg-blue-500 p-2 cursor-pointer rounded"
            onClick={() => navigate("/GetStudent")}
          >
            GetAllStudent
          </li>
          <li
            className="hover:bg-blue-500 p-2 cursor-pointer rounded"
            onClick={() => navigate("/AddStudent")}
          >
            AddStudent
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col ml-64">
        {/* Navbar */}
        <nav className="flex items-center justify-between bg-white shadow px-6 py-4">
          
          <h1 className="text-lg font-semibold">Student APP</h1>
          <div className="flex space-x-4">
            <button className="text-gray-600 hover:text-blue-600">Login</button>
            <button className="text-gray-600 hover:text-blue-600">Signup</button>
          </div>
        </nav>
      

        {/* Page Content */}
        <main className="p-6">
          <Outlet /> {/* This renders the active route */}
        </main>
      </div>
    </div>
  );
}