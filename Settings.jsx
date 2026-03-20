import React, { useState } from "react";

const Settings = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("English");

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-md rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Settings</h2>

      {/* Dark Mode */}
      <div className="flex items-center justify-between border-b pb-4 mb-4">
        <span className="font-medium text-gray-700">Dark Mode</span>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`w-12 h-6 flex items-center rounded-full p-1 transition ${
            darkMode ? "bg-indigo-600" : "bg-gray-300"
          }`}
        >
          <div
            className={`bg-white w-4 h-4 rounded-full shadow transform transition ${
              darkMode ? "translate-x-6" : ""
            }`}
          />
        </button>
      </div>

      {/* Notifications */}
      <div className="flex items-center justify-between border-b pb-4 mb-4">
        <span className="font-medium text-gray-700">Notifications</span>
        <button
          onClick={() => setNotifications(!notifications)}
          className={`w-12 h-6 flex items-center rounded-full p-1 transition ${
            notifications ? "bg-green-500" : "bg-gray-300"
          }`}
        >
          <div
            className={`bg-white w-4 h-4 rounded-full shadow transform transition ${
              notifications ? "translate-x-6" : ""
            }`}
          />
        </button>
      </div>

      {/* Language */}
      <div className="flex items-center justify-between">
        <span className="font-medium text-gray-700">Language</span>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="border rounded-md p-2 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500"
        >
          <option>English</option>
          <option>Hindi</option>
          <option>Gujarati</option>
        </select>
      </div>

      {/* Save Button */}
      <div className="mt-6 flex justify-end">
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition">
          Save Settings
        </button>
      </div>
    </div>
  );
};

export default Settings;