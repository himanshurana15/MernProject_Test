import React, { useEffect, useState } from "react";
import axios from "axios";

function UserList({ refresh }) {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:5000/api/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();   // ✔ runs only when refresh changes
  }, [refresh]);

  return (
    <div>
      <h3>User List</h3>
      <ul>
        {users.map((u) => (
          <li key={u._id}>
            {u.username} — {u.email} — {u.phone}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
