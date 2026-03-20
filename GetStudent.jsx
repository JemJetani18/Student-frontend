import React, { useEffect, useState } from "react";
import { deleteStudent, getStudents } from "./Api";
import { useNavigate } from "react-router-dom";

const GetStudent = () => {
    
    const [student, setstudent] = useState([]);
    const navigate = useNavigate();
    
    // delete code
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are you sure?");
      
        if (!confirmDelete) return;
      
        try {
          await deleteStudent(id);
      
          // ✅ remove from UI instantly
          setstudent(prev =>
            prev.filter(s => s.id !== id)
          );
        } catch (error) {
          console.error(error);
        }
      };


  useEffect(() => {
    getstud();
  }, []);

  const getstud = async () => {
    const res = await getStudents();
    setstudent(res.data);
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-5">Student List</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {student.map((s) => (
          <div
            key={s.id}
            className="bg-white rounded-lg shadow-md p-6 flex flex-col items-start hover:shadow-lg transition"
          >
            <h2 className="text-lg font-semibold text-gray-800">{s.name}</h2>

            <p className="text-gray-600 mt-2">
              <span className="font-medium">Salary:</span> ₹{s.salary}
            </p>

            <p className="text-gray-600 mt-1">
              <span className="font-medium">Email:</span> {s.email}
            </p>
                <div className="flex gap-4 mt-2">
                    <button onClick={() => navigate(`/student/${s.id}`)} className="bg-blue-500 cursor-pointer rounded text-white px-3 py-1 mt-2" >View</button>
                    <button onClick={() => handleDelete(s.id)} className="bg-red-500 text-white px-3 py-1 mt-2 ml-2 rounded" >Delete</button>
                </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GetStudent;
