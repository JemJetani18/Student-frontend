import React, { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { getStudentById, updateStudent } from "./Api";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [salary, setSalary] = useState("");
  const [email, setEmail] = useState("");

  // ✅ fetch existing data
  const fetchData = async () => {
    try {
      const res = await getStudentById(id);
      setName(res.data.name);
      setSalary(res.data.salary);
      setEmail(res.data.email);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  // ✅ UPDATE FUNCTION
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!name || !salary || !email) {
      alert("All fields required");
      return;
    }

    try {
      await updateStudent(id, {
        id,
        name,
        salary: Number(salary),
        email,
      });

      // ✅ redirect after update
      navigate("/GetStudent");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6">
    <h1 className="text-xl font-bold mb-5 text-gray-800">Edit Student</h1>
  
    <form onSubmit={handleUpdate} className="space-y-4">
      {/* Name */}
      <div>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="w-full rounded-md border-gray-300 shadow-sm p-2 
                     focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        />
      </div>
  
      {/* Salary */}
      <div>
        <input
          type="number"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          placeholder="Salary"
          className="w-full rounded-md border-gray-300 shadow-sm p-2 
                     focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        />
      </div>
  
      {/* Email */}
      <div>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full rounded-md border-gray-300 shadow-sm p-2 
                     focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        />
      </div>
  
      {/* Buttons */}
      <div className="flex gap-4 mt-4">
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded-md 
                     hover:bg-green-700 transition"
        >
          Update
        </button>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="bg-gray-500 text-white px-4 py-2 rounded-md 
                     hover:bg-gray-600 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  </div>
  );
}

export default EditStudent;