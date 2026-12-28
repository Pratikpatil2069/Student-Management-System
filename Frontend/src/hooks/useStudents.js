import { useState, useEffect, useCallback } from "react";
import { getAllStudents } from "../services/studentService";

function useStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch students from backend
  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllStudents();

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
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  return {
    students,
    loading,
    error,
    fetchStudents,
    setStudents,
  };
}

export default useStudents;
