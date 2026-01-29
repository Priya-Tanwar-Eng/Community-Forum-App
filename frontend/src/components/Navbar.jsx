import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../reducers/authSlice";
import "../styles/Navbar.css";
import { toggleTheme } from "../reducers/themeSlice";

function Navbar() {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const mode = useSelector((state) => state.theme.mode);

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="nav-link">Feed</Link>

        {isAuthenticated && (
          <Link to="/new" className="nav-link">New Post</Link>
        )}
      </div>

      <div className="nav-right">

        {isAuthenticated ? (
          <>
            <span className="nav-user">Hi, {user.displayName}</span>
            <button
              className="logout-btn"
              onClick={() => dispatch(logout())}
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="login-btn">Login</Link>
        )}
         <button
          className="theme-toggle-btn"
          onClick={() => dispatch(toggleTheme())}
          style={{
            marginRight: "10px",
            padding: "0.3rem 0.6rem",
            cursor: "pointer",
            borderRadius: "5px",
            border: "none",
            backgroundColor: mode === "light" ? "#222" : "#fff",
            color: mode === "light" ? "#fff" : "#222",
            transition: "all 0.3s ease",
          }}
        >
          {mode === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;


