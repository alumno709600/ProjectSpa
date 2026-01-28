import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav style={{ 
      padding: "10px 20px", 
      backgroundColor: "#333", 
      color: "white",
      marginBottom: "20px"
    }}>
      <Link to="/" style={{ color: "white", marginRight: "20px", textDecoration: "none" }}>
        Home
      </Link>
      <Link to="/users" style={{ color: "white", marginRight: "20px", textDecoration: "none" }}>
        Users
      </Link>
      {isAuthenticated ? (
        <>
          <span style={{ marginRight: "20px" }}>Logged In</span>
          <button onClick={logout} style={{ padding: "5px 10px", cursor: "pointer" }}>
            Logout
          </button>
        </>
      ) : (
        <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
          Login
        </Link>
      )}
    </nav>
  );
}

export default Navbar;
