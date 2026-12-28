import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AuthContext from "../context/AuthContext";
import { getAllStudents } from "../services/studentService";
import Loading from "../components/Loading";

function Dashboard() {
  const { user } = useContext(AuthContext);

  const [totalStudents, setTotalStudents] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await getAllStudents();

        if (response.success) {
          setTotalStudents(response.data?.length || 0);
        } else {
          setError(response.message || "Unable to fetch students");
        }
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to connect to server",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const role = user?.role?.replace("ROLE_", "") || "USER";

  return (
    <div className="w-full">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="text-slate-500 mt-2">
          Welcome back,{" "}
          <span className="font-semibold text-blue-600">
            {user?.username || "User"}
          </span>
          !
        </p>
      </div>

      {/* Dashboard Content */}
      {loading && <Loading message="Loading dashboard..." />}

      {!loading && error && (
        <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg">
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {/* Total Students */}
            <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
              <p className="text-sm font-medium text-slate-500">
                Total Students
              </p>

              <h2 className="text-3xl font-bold text-blue-600 mt-3">
                {totalStudents}
              </h2>

              <p className="text-xs text-slate-400 mt-2">
                Students registered in the system
              </p>
            </div>

            {/* Account Role */}
            <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
              <p className="text-sm font-medium text-slate-500">Account Role</p>

              <h2 className="text-3xl font-bold text-green-600 mt-3">{role}</h2>

              <p className="text-xs text-slate-400 mt-2">
                Your current account permission
              </p>
            </div>

            {/* Student Management */}
            <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
              <p className="text-sm font-medium text-slate-500">
                Student Management
              </p>

              <p className="text-slate-700 mt-3 text-sm">
                View and manage student records.
              </p>

              <Link
                to="/students"
                className="inline-block mt-4 text-blue-600 font-semibold text-sm hover:text-blue-800 hover:underline"
              >
                View Students →
              </Link>
            </div>
          </div>

          {/* Information Section */}
          <div className="mt-8 bg-white border border-slate-200 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-slate-800">
              Student Management System
            </h2>

            <p className="text-sm text-slate-500 mt-2 leading-6">
              Manage student information easily from one place. Use the Student
              List section to view student records and access the available
              features for your account.
            </p>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
