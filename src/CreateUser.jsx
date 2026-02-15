import React, { useState } from 'react'
import "./CreateUser.css"
import axios from 'axios'

const BASE_URL = "https://server-ugpt.onrender.com";

function CreateUser() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [age, setAge] = useState("")

  const Submit = async (e) => {
    e.preventDefault();

    axios.post(`${BASE_URL}/createUser`, { name, email, age })
      .then(res => {
        console.log(res);
        window.location.href = "/";
      })
      .catch(err => console.log(err));
  }

  return (
    <div>
      <nav className="custom-navbar">
        <h1 className="navbar-title">CRUD</h1>
      </nav>

      <div className="CREATEcontainer">
        <h2>Add User Information</h2>

        <form onSubmit={Submit}>
          <label>Name</label>
          <input type="text" placeholder="Full Name" onChange={(e) => setName(e.target.value)} />

          <label>Email</label>
          <input type="text" placeholder="Email Address" onChange={(e) => setEmail(e.target.value)} />

          <label>Age</label>
          <input type="number" placeholder="Age" onChange={(e) => setAge(e.target.value)} />

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  )
}

export default CreateUser;
