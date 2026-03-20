import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getStudentById } from "./Api";

function ViewByID() {
  const { id } = useParams(); // URL lavyaa
  const [student, setStudent] = useState("");
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const res = await getStudentById(id);
      setStudent(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  if (!student) return <p>Loading...</p>;

  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6">
    <h1 className="text-2xl font-bold mb-5 text-gray-800">Student Details</h1>
  
    {/* Details */}
    <div className="space-y-3">
      <div className="flex justify-between border-b pb-2">
        <span className="font-semibold text-gray-700">Name:</span>
        <span className="text-gray-600">{student.name}</span>
      </div>
  
      <div className="flex justify-between border-b pb-2">
        <span className="font-semibold text-gray-700">Salary:</span>
        <span className="text-indigo-600 font-medium">₹{student.salary}</span>
      </div>
  
      <div className="flex justify-between">
        <span className="font-semibold text-gray-700">Email:</span>
        <span className="text-gray-600">{student.email}</span>
      </div>
    </div>
  
    {/* Action buttons */}
    <div className="mt-6 flex gap-4">
      <button
        className="bg-blue-500 cursor-pointer rounded text-white px-3 py-1 hover:bg-blue-600 transition"
        onClick={() => navigate(-1)}
      >
        Back
      </button>
      <button
        className="bg-green-600 cursor-pointer rounded text-white px-4 py-1 hover:bg-green-700 transition"
        onClick={() => navigate(`/student/edit/${id}`)}
      >
        Edit
      </button>
    </div>
  </div>
  );
}

export default ViewByID;