export const validateStudent = (student) => {
  if (!student.name.trim()) {
    return "Please enter student name";
  }

  if (!student.email.trim()) {
    return "Please enter email";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(student.email)) {
    return "Please enter a valid email";
  }

  const age = Number(student.age);

  if (!Number.isInteger(age) || age < 1 || age > 100) {
    return "Age must be between 1 and 100";
  }

  return "";
};
