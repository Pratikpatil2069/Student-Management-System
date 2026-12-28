import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { addStudent } from "../services/studentService";

function AddStudent() {
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    email: "",
    age: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setStudent({
      ...student,
      [name]: value,
    });
  };

  // Submit student details
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (Number(student.age) < 1 || Number(student.age) > 100) {
      setError("Age must be between 1 and 100");
      return;
    }

    try {
      setLoading(true);

      const response = await addStudent({
        name: student.name.trim(),
        email: student.email.trim(),
        age: Number(student.age),
      });

      if (response.success) {
        setSuccess("Student added successfully!");

        setStudent({
          name: "",
          email: "",
          age: "",
        });

        setTimeout(() => {
          navigate("/students");
        }, 1000);
      } else {
        setError(response.message || "Unable to add student");
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to add student. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Page Heading */}
      <div>
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
          <Link to="/students" className="hover:text-blue-600">
            Students
          </Link>
          <span>/</span>
          <span className="text-blue-600 font-medium">Add Student</span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
          Add New Student
        </h1>

        <p className="text-slate-500 mt-2">
          Enter the student's information to register a new student.
        </p>
      </div>

      {/* Form Card */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        {/* Form Header */}
        <div className="bg-blue-50 border-b border-blue-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-blue-600 text-white rounded-lg flex items-center justify-center text-xl">
              +
            </div>

            <div>
              <h2 className="text-lg font-semibold text-slate-800">
                Student Information
              </h2>
              <p className="text-sm text-slate-500">
                Fill in all required details below.
              </p>
            </div>
          </div>
        </div>

        {/* Student Form */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8">
          {/* Student Name */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Student Name <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              name="name"
              value={student.name}
              onChange={handleChange}
              placeholder="Enter student name"
              required
              className="w-full border border-slate-200 bg-slate-50 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
            />

            <p className="text-xs text-slate-400 mt-2">
              Enter the student's full name.
            </p>
          </div>

          {/* Student Email */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Email Address <span className="text-red-500">*</span>
            </label>

            <input
              type="email"
              name="email"
              value={student.email}
              onChange={handleChange}
              placeholder="example@gmail.com"
              required
              className="w-full border border-slate-200 bg-slate-50 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
            />

            <p className="text-xs text-slate-400 mt-2">
              Provide a valid and unique email address.
            </p>
          </div>

          {/* Student Age */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Age <span className="text-red-500">*</span>
            </label>

            <input
              type="number"
              name="age"
              value={student.age}
              onChange={handleChange}
              placeholder="Enter student age"
              min="1"
              max="100"
              required
              className="w-full border border-slate-200 bg-slate-50 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
            />

            <p className="text-xs text-slate-400 mt-2">
              Age must be between 1 and 100.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg mb-5 text-sm">
              {error}
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-lg mb-5 text-sm">
              {success}
            </div>
          )}

          {/* Buttons */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-5 border-t border-slate-100">
            <Link
              to="/students"
              className="text-center border border-slate-300 text-slate-600 px-6 py-3 rounded-lg text-sm font-semibold hover:bg-slate-50 transition"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-sm"
            >
              {loading ? "Saving..." : "Add Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddStudent;
