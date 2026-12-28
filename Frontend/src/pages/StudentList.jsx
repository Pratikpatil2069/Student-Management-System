import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllStudents, deleteStudent } from "../services/studentService";
import Loading from "../components/Loading";
import ConfirmDialog from "../components/ConfirmDialog";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");

  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 5;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showDialog, setShowDialog] = useState(false);

  // Get user role
  const role = localStorage.getItem("role")?.replace("ROLE_", "");
  const isAdmin = role === "ADMIN";

  // Fetch students from backend
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllStudents({
        size: 1000,
      });

      if (response.success && Array.isArray(response.data)) {
        setStudents(response.data);
      } else {
        setStudents([]);
        setError(response.message || "Unable to fetch students");
      }
    } catch (error) {
      setError(error.response?.data?.message || "Failed to fetch students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Search and sorting
  useEffect(() => {
    let result = [...students];

    if (search.trim()) {
      result = result.filter((student) =>
        student.name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    result.sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }

      if (sortBy === "age") {
        return a.age - b.age;
      }

      return 0;
    });

    setFilteredStudents(result);
    setCurrentPage(1);
  }, [students, search, sortBy]);

  // Pagination
  const lastIndex = currentPage * studentsPerPage;
  const firstIndex = lastIndex - studentsPerPage;

  const currentStudents = filteredStudents.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);

  // Open delete confirmation
  const handleDeleteClick = (student) => {
    setSelectedStudent(student);
    setShowDialog(true);
  };

  // Delete student
  const handleDelete = async () => {
    try {
      const response = await deleteStudent(selectedStudent.id);

      if (response.success) {
        setStudents((previousStudents) =>
          previousStudents.filter(
            (student) => student.id !== selectedStudent.id,
          ),
        );
      } else {
        setError(response.message || "Unable to delete student");
      }
    } catch (error) {
      setError(error.response?.data?.message || "Failed to delete student");
    } finally {
      setShowDialog(false);
      setSelectedStudent(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
            Student List
          </h1>
          <p className="text-slate-500 mt-1">
            View and manage all registered students.
          </p>
        </div>

        {isAdmin && (
          <Link
            to="/students/add"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg font-medium hover:bg-blue-700 transition shadow-sm"
          >
            <span className="text-lg">+</span>
            Add Student
          </Link>
        )}
      </div>

      {/* Student Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <p className="text-sm text-slate-500 font-medium">Total Students</p>
          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            {students.length}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Registered in the system
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <p className="text-sm text-slate-500 font-medium">Search Results</p>
          <h2 className="text-3xl font-bold text-blue-600 mt-2">
            {filteredStudents.length}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Students matching your search
          </p>
        </div>
      </div>

      {/* Search and Sorting */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex-1 relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              ⌕
            </span>

            <input
              type="text"
              placeholder="Search by student name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-slate-200 bg-slate-50 rounded-lg pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-slate-200 bg-slate-50 rounded-lg px-4 py-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="name">Sort by Name</option>
            <option value="age">Sort by Age</option>
          </select>
        </div>
      </div>

      {/* Loading */}
      {loading && <Loading message="Fetching students..." />}

      {/* Error */}
      {!loading && error && (
        <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl flex items-center justify-between gap-3">
          <p className="text-sm">{error}</p>
          <button
            onClick={fetchStudents}
            className="text-sm font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Student Table */}
      {!loading && !error && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100">
            <h2 className="text-lg font-semibold text-slate-800">
              All Students
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Student information and details
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-4 font-semibold">#</th>
                  <th className="px-5 py-4 font-semibold">Student Name</th>
                  <th className="px-5 py-4 font-semibold">Email Address</th>
                  <th className="px-5 py-4 font-semibold">Age</th>
                  {isAdmin && (
                    <th className="px-5 py-4 font-semibold text-center">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {currentStudents.length > 0 ? (
                  currentStudents.map((student, index) => (
                    <tr
                      key={student.id}
                      className="hover:bg-blue-50/40 transition"
                    >
                      <td className="px-5 py-4 text-sm text-slate-500">
                        {firstIndex + index + 1}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold shrink-0">
                            {student.name?.charAt(0)?.toUpperCase()}
                          </div>
                          <span className="text-sm font-semibold text-slate-800">
                            {student.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {student.email}
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex items-center bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm font-medium">
                          {student.age} years
                        </span>
                      </td>

                      {isAdmin && (
                        <td className="px-5 py-4">
                          <div className="flex justify-center items-center gap-4">
                            <Link
                              to={`/students/edit/${student.id}`}
                              className="text-blue-600 hover:text-blue-800 text-sm font-semibold transition"
                            >
                              Edit
                            </Link>

                            <button
                              onClick={() => handleDeleteClick(student)}
                              className="text-red-500 hover:text-red-700 text-sm font-semibold transition"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={isAdmin ? 5 : 4} className="text-center py-14">
                      <div className="text-3xl mb-3">📋</div>
                      <p className="font-semibold text-slate-700">
                        No students found
                      </p>
                      <p className="text-sm text-slate-500 mt-1">
                        Try changing your search.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 0 && (
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 px-5 py-4 border-t border-slate-100">
              <p className="text-sm text-slate-500">
                Showing {filteredStudents.length === 0 ? 0 : firstIndex + 1} to{" "}
                {Math.min(lastIndex, filteredStudents.length)} of{" "}
                {filteredStudents.length} students
              </p>

              {totalPages > 1 && (
                <div className="flex items-center gap-3">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                    className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                  >
                    Previous
                  </button>

                  <span className="text-sm font-medium text-slate-700">
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                    className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={showDialog}
        title="Delete Student"
        message={`Are you sure you want to delete ${selectedStudent?.name}?`}
        onConfirm={handleDelete}
        onCancel={() => {
          setShowDialog(false);
          setSelectedStudent(null);
        }}
      />
    </div>
  );
}

export default StudentList;
