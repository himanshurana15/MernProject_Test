import React, { useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";

function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div style={{ padding: 20 }}>
      <h2>MERN Stack User App</h2>
      <UserForm onAdd={() => setRefresh(!refresh)} />
      <UserList refresh={refresh} />
    </div> 
  );
}

export default App;
