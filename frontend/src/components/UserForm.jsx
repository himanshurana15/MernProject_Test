import React, { useState } from "react";
import axios from "axios";

function UserForm({ onAdd }) {
  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/api/users", form);

    setForm({ username: "", email: "", phone: "" });
    onAdd(); // refresh list
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 30 }}>
      <h3>Add New User</h3>

      <input
        type="text"
        name="username"
        placeholder="Enter Name"
        value={form.username}
        onChange={handleChange}
        required
      /><br /><br />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={form.email}
        onChange={handleChange}
        required
      /><br /><br />

      <input
        type="text"
        name="phone"
        placeholder="Phone Number"
        value={form.phone}
        onChange={handleChange}
        required
      /><br /><br />

      <button type="submit">Add User</button>
    </form>
  );
}

export default UserForm;
