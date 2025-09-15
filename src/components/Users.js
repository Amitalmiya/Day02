import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Users = () => {
  const [data, setData] = useState([{}]);

  const navigate = useNavigate();

  useEffect(() => {
    getUser();
    // console.log(data);
  }, []);

  const getUser = async () => {
    await axios
      .get("http://localhost:5000/users")
      .then((res) => setData(res.data));
  };

  const handleDelete = async (id) => {
    await axios
      .delete(`http://localhost:5000/users/${id}`)
      .then((res) => alert("deleted succesfully"));
    getUser();
  };
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">User List</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="py-2 px-4 border-b">ID</th>
              <th className="py-2 px-4 border-b">First Name</th>
              <th className="py-2 px-4 border-b">Last Name</th>
              <th className="py-2 px-4 border-b">Email</th>
              <th className="py-2 px-4 border-b">Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((user) => (
              <tr key={user.id} className="text-center hover:bg-gray-50">
                <td className="py-2 px-4 border-b">{user.id}</td>
                <td className="py-2 px-4 border-b">{user.firstName}</td>
                <td className="py-2 px-4 border-b">{user.lastName}</td>
                <td className="py-2 px-4 border-b">{user.email}</td>
                <td className="py-3 px-6 border-b">
                  
                  <button
                    className="mx-1 px-1 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                    onClick={() => {navigate(`/view/${user.id}`);}}
                  >
                    view
                  </button>
                  
                  <button
                    className="mx-1 px-1 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                    onClick={() => {
                    navigate(`/update/${user.id}`); // go to update page with user id
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="mx-1 px-1 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
