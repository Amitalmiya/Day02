import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const UpdateUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [updateData, setUpdateData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  // Fetch user data by id
  useEffect(() => {
    axios.get(`http://localhost:5000/users/${id}`)
      .then(res => setUpdateData(res.data))
      .catch(err => console.error("Error fetching user:", err));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/users/${id}`, updateData);
      alert("User updated successfully!");
      navigate("/users"); // go back to users list
    } catch (error) {
      console.error("Error updating user:", error);
      alert("Update failed");
    }
  };
  

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">
          Update User
        </h2>

        <form onSubmit={handleSubmit}>
          {/* First Name */}
          <div className="mb-4">
            <input
              type="text"
              placeholder="First Name"
              value={updateData.firstName}
              onChange={(e) =>
                setUpdateData({ ...updateData, firstName: e.target.value })
              }
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Last Name */}
          <div className="mb-4">
            <input
              type="text"
              placeholder="Last Name"
              value={updateData.lastName}
              onChange={(e) =>
                setUpdateData({ ...updateData, lastName: e.target.value })
              }
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <input
              type="email"
              placeholder="Email"
              value={updateData.email}
              onChange={(e) =>
                setUpdateData({ ...updateData, email: e.target.value })
              }
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <input
              type="password"
              placeholder="Password"
              value={updateData.password}
              onChange={(e) =>
                setUpdateData({ ...updateData, password: e.target.value })
              }
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-4">
            <input
              type="password"
              placeholder="Confirm Password"
              value={updateData.confirmPassword}
              onChange={(e) =>
                setUpdateData({ ...updateData, confirmPassword: e.target.value })
              }
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="button"
            className="bg-gray-500 text-white p-2 mx-2 hover:bg-red-500 transition"
            onClick={() => navigate("/users")}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-blue-500 text-white p-2 mx-2 hover:bg-blue-600 transition"
          >
            Update
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateUser;
