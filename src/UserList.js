import React from "react";

const UserList = ({ users }) => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>📋  list of users</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {users.map((user) => (
          <li
            key={user.id}
            style={{
              marginBottom: "15px",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              backgroundColor: "#f9f9f9",
            }}
          >
            <h3>{user.name}</h3>
            <p>📧 {user.email}</p>
            <p>📱 {user.phone}</p>
            <p>🏙️ {user.address.city}</p>
            <p>🏢 {user.company.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;