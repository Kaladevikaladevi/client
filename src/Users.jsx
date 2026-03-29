import React, { useEffect, useState } from "react";
import "./Users.css";
import { Link } from "react-router-dom";
import axios from "axios";

const BASE_URL = "https://server-ugpt.onrender.com";

function Users() {
  const [users, setUsers] = useState([]);

  // ✅ Fetch users
  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/getUsers`);
      setUsers(res.data.users || res.data); // handle both cases
    } catch (err) {
      console.log("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ✅ Delete user
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/deleteUser/${id}`);
      
      // safer state update
      setUsers((prevUsers) =>
        prevUsers.filter((user) => user._id !== id)
      );
    } catch (err) {
      console.log("Error deleting user:", err);
    }
  };

  return (
    <>
      <nav className="custom-navbar">
        <h1 className="navbar-title">CRUD</h1>
      </nav>

      <center>
        <h2 className="mb-4">User List</h2>
      </center>

      <div className="container mt-4">
        <table className="table table-striped text-center">
          <thead className="table">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.age}</td>
                  <td>
                    <Link
                      to={`/update/${user._id}`}
                      className="btn btn-outline-primary btn-sm me-2"
                    >
                      Update
                    </Link>

                    <button
                      onClick={() => handleDelete(user._id)}
                      className="btn btn-outline-danger btn-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No Users Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <center>
        <Link to="/create" className="btn btn-outline-primary btn-sm">
          Add New User +
        </Link>
      </center>
    </>
  );
} 

export default Users;