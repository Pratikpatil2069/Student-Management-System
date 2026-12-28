import { NavLink } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";

function Sidebar() {
  const { user } = useContext(AuthContext);

  const role = user?.role?.replace("ROLE_", "");
  const isAdmin = role === "ADMIN";

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg mb-2 text-sm font-medium transition ${
      isActive
        ? "bg-blue-600 text-white shadow-sm"
        : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
    }`;

  return (
    <aside className="w-56 md:w-64 shrink-0 min-h-[calc(100vh-4rem)] bg-white border-r border-slate-200 p-4">
      {/* Sidebar Heading */}
      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-5 px-3">
        Main Menu
      </h2>

      {/* Navigation Links */}
      <nav>
        <NavLink to="/dashboard" className={linkStyle}>
          <span className="text-lg">▦</span>
          Dashboard
        </NavLink>

        <NavLink to="/students" className={linkStyle}>
          <span className="text-lg">👥</span>
          Student List
        </NavLink>

        {isAdmin && (
          <NavLink to="/students/add" className={linkStyle}>
            <span className="text-lg">＋</span>
            Add Student
          </NavLink>
        )}
      </nav>
    </aside>
  );
}

export default Sidebar;
