import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";
import Register from "./components/Register";
import Users from "./components/Users";
import UpdateUser from "./components/UpdateUser";
import ViewUser from "./components/ViewUser";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <div className="p-4 space-x-4 shadow text-blue-800 bg-white-500">
          <Link to="/users" className="mx-5 mr-2 hover:underline">
            Users
          </Link>
          <Link to="/register" className="mx-10 mr-2 hover:underline">
            Register
          </Link>
        </div>
        <Routes>
          <Route path='/' element={<div className="p-4 text-center text-xl font-sarif">Welcome to Demo website</div>}/>
          <Route path='/users' element={<Users />} />
          <Route path='/register' element={<Register />}/>
          <Route path="update/:id" element={<UpdateUser />}/>
          <Route path="view/:id" element={<ViewUser />}/>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
