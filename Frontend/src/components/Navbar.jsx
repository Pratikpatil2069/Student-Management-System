import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const role = user?.role?.replace("ROLE_", "") || "USER";

  return (
    <nav className="h-16 bg-white border-b border-slate-200 shadow-sm flex items-center justify-between px-4 md:px-6">
      {/* Application Name */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-xl shrink-0">
          🎓
        </div>

        <h1 className="text-base sm:text-lg md:text-xl font-bold text-blue-700 truncate">
          Student Management System
        </h1>
      </div>

      {/* User Information */}
      <div className="flex items-center gap-3 md:gap-5 shrink-0">
        <div className="w-9 h-9 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold">
          {user?.username?.charAt(0)?.toUpperCase() || "U"}
        </div>

        <div className="hidden sm:block text-right">
          <p className="text-sm font-semibold text-slate-800">
            {user?.username || "User"}
          </p>

          <p className="text-xs text-slate-500">{role}</p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-3 md:px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
