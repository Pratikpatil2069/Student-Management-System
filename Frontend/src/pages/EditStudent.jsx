
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { getStudentById, updateStudent } from "../services/studentService";
import Loading from "../components/Loading";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    email: "",
    age: "",
  });

  const [loading, setLoading] = useState(true);
  const [studentLoaded, setStudentLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch existing student details
  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const response = await getStudentById(id);

        if (response.success && response.data) {
          setStudent({
            name: response.data.name || "",
            email: response.data.email || "",
            age: response.data.age ?? "",
          });

          setStudentLoaded(true);
        } else {
          setError(response.message || "Student not found");
        }
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to fetch student details"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setStudent({
      ...student,
      [name]: value,
    });
  };

  // Update student details
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!student.name.trim()) {
      setError("Please enter student name");
      return;
    }

    if (!student.email.trim()) {
      setError("Please enter student email");
      return;
    }

    if (
      Number(student.age) < 1 ||
      Number(student.age) > 100 ||
      student.age === ""
    ) {
      setError("Age must be between 1 and 100");
      return;
    }

    try {
      setSaving(true);

      const response = await updateStudent(id, {
        name: student.name.trim(),
        email: student.email.trim(),
        age: Number(student.age),
      });

      if (response.success) {
        setSuccess("Student updated successfully!");

        setTimeout(() => {
          navigate("/students");
        }, 1000);
      } else {
        setError(response.message || "Unable to update student");
      }
    } catch (error) {
      setError(error.response?.data?.message || "Failed to update student");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loading message="Loading student details..." />;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">

      {/* Page Heading */}
      <div>
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
          <Link to="/students" className="hover:text-blue-600">
            Students
          </Link>
          <span>/</span>
          <span className="text-blue-600 font-medium">Edit Student</span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
          Edit Student
        </h1>

        <p className="text-slate-500 mt-2">
          Update the student's personal information.
        </p>
      </div>

      {/* Error while fetching */}
      {!studentLoaded && (
        <div className="bg-white border border-red-200 rounded-xl shadow-sm p-6">
          <div className="w-12 h-12 bg-red-50 text-red-600 rounded-full flex items-center justify-center text-xl mb-4">
            !
          </div>

          <h2 className="text-lg font-semibold text-slate-800 mb-2">
            Unable to load student
          </h2>

          <p className="text-sm text-red-600">
            {error || "Student not found"}
          </p>

          <Link
            to="/students"
            className="inline-block mt-5 bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
          >
            Back to Student List
          </Link>
        </div>
      )}

      {/* Edit Form */}
      {studentLoaded && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">

          {/* Form Header */}
          <div className="bg-blue-50 border-b border-blue-100 px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-blue-600 text-white rounded-lg flex items-center justify-center text-xl">
                ✎
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-800">
                  Student Information
                </h2>
                <p className="text-sm text-slate-500">
                  Modify the details and save your changes.
                </p>
              </div>
            </div>
          </div>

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
                placeholder="Enter email address"
                required
                className="w-full border border-slate-200 bg-slate-50 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
              />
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
                min="1"
                max="100"
                placeholder="Enter student age"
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
                disabled={saving}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-sm"
              >
                {saving ? "Updating..." : "Update Student"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default EditStudent;
