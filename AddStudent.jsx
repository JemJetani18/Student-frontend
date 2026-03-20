import React, { useState } from 'react'
import { addStudent } from './Api';

const AddStudent = ({Onadd}) => {

  const [name, setname] = useState("")
  const [salary, setsalary] = useState("")
  const [email, setemail] = useState("")

  const handleSunmit = async (e)=>{
    e.preventDefault()

    if(!name || !salary || !email){
      alert('All fields required')
    }

    const newstudent={
      name,
      salary: Number(salary),
      email,
    };

    const res = await addStudent(newstudent)

    Onadd?.(res.data)

    setname("")
    setsalary("")
    setemail("")
  };
  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Student Form</h2>
      <form onSubmit={handleSunmit} className="space-y-4">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className="mt-1 p-2 block w-full rounded-md border-gray-300 shadow-sm 
                       focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            placeholder="Enter student name"
            value={name}
            onChange={(e)=>setname(e.target.value)}
          />
        </div>

        {/* Salary */}
        <div>
          <label htmlFor="salary" className="block text-sm font-medium text-gray-700">
            Salary
          </label>
          <input
            type="text"
            id="salary"
            name="salary"
            className="mt-1 p-2 block w-full rounded-md border-gray-300 shadow-sm 
                       focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            placeholder="Enter salary"
            value= {salary}
            onChange={(e)=>setsalary(e.target.value)}
          /> 
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="mt-1 p-2 block w-full rounded-md border-gray-300 shadow-sm 
                       focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            placeholder="Enter email address"
            value={email}
            onChange={(e)=>setemail(e.target.value)}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md 
                     hover:bg-indigo-700 focus:outline-none focus:ring-2 
                     focus:ring-indigo-500 focus:ring-offset-2"
        >
          Save Student
        </button>
      </form>
    </div>
  );
  };
    
    


export default AddStudent