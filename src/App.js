import React, { useEffect, useState } from "react";
import axios from "axios";
import UserList from "./UserList";

function App() {
  const [users, setUsers] = useState(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => setUsers(response.data))
      .catch((error) => console.error(error));
  }, []);

  return <div className="App">{users && <UserList users={users} />}</div>;
}

export default App;
