import React from "react";

const Profile = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        {/* Avatar */}
        <div className="flex flex-col items-center">
          <img
            className="w-24 h-24 rounded-full border-4 border-indigo-500"
            src=""
            alt=""
          />
          <h2 className="mt-4 text-2xl font-bold text-gray-800">John Doe</h2>
          <p className="text-gray-600">Computer Science Student</p>
        </div>

        {/* Info Section */}
        <div className="mt-6 space-y-4">
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Email:</span>
            <span className="text-gray-600">john.doe@example.com</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Phone:</span>
            <span className="text-gray-600">+91 98765 43210</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Enrollment:</span>
            <span className="text-gray-600">2023-CS-120</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Semester:</span>
            <span className="text-gray-600">6th</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex space-x-4">
          <button className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition">
            Edit Profile
          </button>
          <button className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition">
            Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;