import { Link } from "react-router-dom";
import { useUsers } from "../hooks/useUsers";

function Users() {
  const { users, loading, error } = useUsers();

  if (loading) return <p style={{ padding: "20px" }}>Loading users...</p>;
  if (error) return <p style={{ padding: "20px", color: "red" }}>Error: {error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Users List</h1>
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {users.map((user) => (
            <li 
              key={user.id} 
              style={{ 
                padding: "10px", 
                marginBottom: "10px", 
                backgroundColor: "#f0f0f0",
                borderRadius: "4px"
              }}
            >
              <Link 
                to={`/users/${user.id}`}
                style={{ textDecoration: "none", color: "#0066cc" }}
              >
                {user.name} {user.surname}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Users;
