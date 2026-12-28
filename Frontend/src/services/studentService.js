import api from "./api";

// Get all students
export const getAllStudents = async (params = {}) => {
  const response = await api.get("/Students", {
    params,
  });

  return response.data;
};

// Get student by ID
export const getStudentById = async (id) => {
  const response = await api.get(`/Students/${id}`);

  return response.data;
};

// Add new student
export const addStudent = async (studentData) => {
  const response = await api.post("/Students", studentData);

  return response.data;
};

// Update student
export const updateStudent = async (id, studentData) => {
  const response = await api.put(`/Students/${id}`, studentData);

  return response.data;
};

// Delete student
export const deleteStudent = async (id) => {
  const response = await api.delete(`/Students/${id}`);

  return response.data;
};
