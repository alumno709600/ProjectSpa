import { useParams, Link } from "react-router-dom";
import { useUsers } from "../hooks/useUsers";

function UserDetail() {
  const { id } = useParams<{ id: string }>();
  const { users, loading } = useUsers();

  if (loading) return <p style={{ padding: "20px" }}>Loading...</p>;

  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return (
      <div style={{ padding: "20px" }}>
        <p>User not found</p>
        <Link to="/users">Back to Users</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/users" style={{ color: "#0066cc", textDecoration: "none" }}>
        ← Back to Users
      </Link>
      <div style={{ marginTop: "20px", padding: "20px", backgroundColor: "#f0f0f0", borderRadius: "4px" }}>
        <h2>
          {user.name} {user.surname}
        </h2>
        <p>
          <strong>ID:</strong> {user.id}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
      </div>
    </div>
  );
}

export default UserDetail;
