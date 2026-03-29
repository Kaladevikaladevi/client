import React, { useEffect, useState } from "react";
import "./Update.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const BASE_URL = "https://server-ugpt.onrender.com";

function Update() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  useEffect(() => {
    axios.get(`${BASE_URL}/getUser/${id}`)
      .then(res => {
        setName(res.data.name);
        setEmail(res.data.email);
        setAge(res.data.age);
      })
      .catch(err => console.log(err));
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();

    axios.put(`${BASE_URL}/updateUser/${id}`, {
      name,
      email,
      age
    })
      .then(() => navigate("/"))
      .catch(err => console.log(err));
  };

  return (
    <div>
      <nav className="custom-navbar">
        <h1 className="navbar-title">CRUD</h1>
      </nav>

      <h2 style={{ textAlign: "center", marginTop: "20px" }}>
        Update User
      </h2>

      <div className="container">
        <div className="right">
          <h2>User Information</h2>

          <form onSubmit={handleUpdate}>
            <label>Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />

            <label>Age</label>
            <input type="number" value={age} onChange={(e) => setAge(e.target.value)} />

            <label>Email</label>
            <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />

            <button type="submit">Update</button>

            <p className="signup">
              Back to <Link to="/">Users</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Update;

