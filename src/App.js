// src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import api from './services/api';
import LoginForm from './components/auth/LoginForm';
import RegistrationForm from './components/auth/RegistrationForm';
import StudentDashboard from './components/student/StudentDashboard';
import AdminDashboard from './components/admin/AdminDashboard';
// Assuming StudentForm, CourseForm, EnrollmentForm are still used within dashboards/modals
// and are imported there, or kept here if globally needed. For modals, they are often
// managed within the dashboard components themselves.
// import StudentForm from './components/forms/StudentForm';
// import CourseForm from './components/forms/CourseForm';
// import EnrollmentForm from './components/forms/EnrollmentForm';

const App = () => {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState({ students: false, courses: false, enrollments: false });
  const [error, setError] = useState(null);

  // Consider moving form modals state to respective dashboard components
  // const [showStudentForm, setShowStudentForm] = useState(false);
  // const [showCourseForm, setShowCourseForm] = useState(false);
  // const [showEnrollmentForm, setShowEnrollmentForm] = useState(false);
  // const [editingStudent, setEditingStudent] = useState(null);
  // const [editingCourse, setEditingCourse] = useState(null);
  // const [editingEnrollment, setEditingEnrollment] = useState(null);

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loginError, setLoginError] = useState('');

  // Check for existing token on initial load
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setIsAuthenticated(true);
      setCurrentUser(JSON.parse(localStorage.getItem('user'))); // Optional: store user in localStorage too
      fetchData();
    }
  }, []);

  const fetchData = async () => {
    setLoading({ students: true, courses: true, enrollments: true });
    setError(null);
    try {
      const [studentsRes, coursesRes, enrollmentsRes] = await Promise.all([
        api.get('/students'),
        api.get('/courses'),
        api.get('/enrollments'),
      ]);
      setStudents(studentsRes.data);
      setCourses(coursesRes.data);
      setEnrollments(enrollmentsRes.data);
    } catch (err) {
      console.error("Failed to fetch data:", err);
      setError("Failed to load data. Please try again later.");
    } finally {
      setLoading({ students: false, courses: false, enrollments: false });
    }
  };

  const handleLogin = async (credentials) => {
    setLoginError('');
    try {
      const response = await api.post('/auth/login', credentials);
      const { token, user } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user)); // Optional
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      setCurrentUser(user);
      setIsAuthenticated(true);
      fetchData();
      // Navigation handled by router based on isAuthenticated
    } catch (err) {
      console.error("App Login failed:", err);
      const errorMsg = err.response?.data?.message || "Login failed. Please check your credentials.";
      setLoginError(errorMsg);
      throw err;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    delete api.defaults.headers.common['Authorization'];
    setIsAuthenticated(false);
    setCurrentUser(null);
    setStudents([]);
    setCourses([]);
    setEnrollments([]);
  };

  const handleRegister = async (userData) => {
    try {
      // Adjust endpoint as needed (e.g., /auth/register, /students)
      const response = await api.post('/auth/register', userData);
      console.log("Registration successful:", response.data);
      // Optionally, automatically log the user in or redirect to login
      // await handleLogin({ email: userData.email, password: userData.password });
      // Or redirect to login page
      // navigate('/login'); // Requires useNavigate in the component calling this
      return response.data;
    } catch (err) {
      console.error("App Registration failed:", err);
      const errorMsg = err.response?.data?.message || "Registration failed. Please try again.";
      throw err;
    }
  };

  // --- Student CRUD Handlers ---
  const handleAddStudent = async (studentData) => {
    try {
      const response = await api.post('/students', studentData);
      setStudents([...students, response.data]);
      // setShowStudentForm(false); // Managed in StudentDashboard
    } catch (err) {
      console.error("Failed to add student:", err);
      setError("Failed to add student.");
    }
  };

  const handleUpdateStudent = async (updatedStudent) => {
    try {
      const response = await api.put(`/students/${updatedStudent.id}`, updatedStudent);
      setStudents(students.map(s => s.id === updatedStudent.id ? response.data : s));
      // setEditingStudent(null); // Managed in StudentDashboard
      // setShowStudentForm(false); // Managed in StudentDashboard
    } catch (err) {
      console.error("Failed to update student:", err);
      setError("Failed to update student.");
    }
  };

  const handleDeleteStudent = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        await api.delete(`/students/${id}`);
        setStudents(students.filter(s => s.id !== id));
        setEnrollments(enrollments.filter(e => e.studentId !== id));
      } catch (err) {
        console.error("Failed to delete student:", err);
        setError("Failed to delete student.");
      }
    }
  };

  // --- Course CRUD Handlers ---
  const handleAddCourse = async (courseData) => {
    try {
      const response = await api.post('/courses', courseData);
      setCourses([...courses, response.data]);
      // setShowCourseForm(false); // Managed in CourseManagement/AdminDashboard
    } catch (err) {
      console.error("Failed to add course:", err);
      setError("Failed to add course.");
    }
  };

  const handleUpdateCourse = async (updatedCourse) => {
    try {
      const response = await api.put(`/courses/${updatedCourse.id}`, updatedCourse);
      setCourses(courses.map(c => c.id === updatedCourse.id ? response.data : c));
      // setEditingCourse(null); // Managed in CourseManagement/AdminDashboard
      // setShowCourseForm(false); // Managed in CourseManagement/AdminDashboard
    } catch (err) {
      console.error("Failed to update course:", err);
      setError("Failed to update course.");
    }
  };

  const handleDeleteCourse = async (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await api.delete(`/courses/${id}`);
        setCourses(courses.filter(c => c.id !== id));
        setEnrollments(enrollments.filter(e => e.courseId !== id));
      } catch (err) {
        console.error("Failed to delete course:", err);
        setError("Failed to delete course.");
      }
    }
  };

  // --- Enrollment CRUD Handlers ---
  const handleAddEnrollment = async (enrollmentData) => {
    try {
      const response = await api.post('/enrollments', enrollmentData);
      setEnrollments([...enrollments, response.data]);
      // setShowEnrollmentForm(false); // Managed in EnrollmentManagement/AdminDashboard
    } catch (err) {
      console.error("Failed to add enrollment:", err);
      setError("Failed to add enrollment.");
    }
  };

  const handleUpdateEnrollment = async (updatedEnrollment) => {
    try {
      const response = await api.put(`/enrollments/${updatedEnrollment.id}`, updatedEnrollment);
      setEnrollments(enrollments.map(e => e.id === updatedEnrollment.id ? response.data : e));
      // setEditingEnrollment(null); // Managed in EnrollmentManagement/AdminDashboard
      // setShowEnrollmentForm(false); // Managed in EnrollmentManagement/AdminDashboard
    } catch (err) {
      console.error("Failed to update enrollment:", err);
      setError("Failed to update enrollment.");
    }
  };

  const handleDeleteEnrollment = async (id) => {
    if (window.confirm("Are you sure you want to delete this enrollment?")) {
      try {
        await api.delete(`/enrollments/${id}`);
        setEnrollments(enrollments.filter(e => e.id !== id));
      } catch (err) {
        console.error("Failed to delete enrollment:", err);
        setError("Failed to delete enrollment.");
      }
    }
  };

  // --- Helper functions for display names ---
  const getStudentName = (studentId) => {
    const student = students.find(s => s.id === studentId);
    return student ? `${student.firstName} ${student.lastName}` : 'Unknown Student';
  };

  const getCourseName = (courseId) => {
    const course = courses.find(c => c.id === courseId);
    return course ? course.courseName : 'Unknown Course';
  };

  const getCourseCode = (courseId) => {
    const course = courses.find(c => c.id === courseId);
    return course ? course.courseCode : 'Unknown';
  };

  // Dashboard stats (calculated from fetched data)
  const totalStudents = students.length;
  const totalCourses = courses.length;
  const totalEnrollments = enrollments.length;
  const activeEnrollments = enrollments.filter(e => e.status === 'Active').length;

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />} />

          <Route
            path="/login"
            element={<LoginForm onLogin={handleLogin} error={loginError} />}
          />
          <Route
            path="/register"
            element={<RegistrationForm onRegister={handleRegister} />}
          />

          {/* Protected Routes */}
          <Route
            path="/dashboard/*"
            element={isAuthenticated ? (
              <StudentDashboard
                // Pass necessary props to StudentDashboard
                students={students}
                courses={courses}
                enrollments={enrollments}
                loading={loading}
                error={error}
                currentUser={currentUser}
                onLogout={handleLogout}
                // Handlers if needed directly in dashboard
                onDeleteStudent={handleDeleteStudent}
                onDeleteCourse={handleDeleteCourse}
                onDeleteEnrollment={handleDeleteEnrollment}
                getStudentName={getStudentName}
                getCourseName={getCourseName}
                getCourseCode={getCourseCode}
                totalStudents={totalStudents}
                totalCourses={totalCourses}
                totalEnrollments={totalEnrollments}
                activeEnrollments={activeEnrollments}
                fetchData={fetchData} // If dashboard needs to refresh data
              />
            ) : (
              <Navigate to="/login" replace />
            )}
          />
          <Route
            path="/admin/*"
            element={isAuthenticated && currentUser?.role === 'admin' ? (
              <AdminDashboard
                // Pass necessary props to AdminDashboard
                students={students}
                courses={courses}
                enrollments={enrollments}
                loading={loading}
                error={error}
                currentUser={currentUser}
                onLogout={handleLogout}
                // CRUD handlers for admin
                onAddStudent={handleAddStudent}
                onUpdateStudent={handleUpdateStudent}
                onDeleteStudent={handleDeleteStudent}
                onAddCourse={handleAddCourse}
                onUpdateCourse={handleUpdateCourse}
                onDeleteCourse={handleDeleteCourse}
                onAddEnrollment={handleAddEnrollment}
                onUpdateEnrollment={handleUpdateEnrollment}
                onDeleteEnrollment={handleDeleteEnrollment}
                getStudentName={getStudentName}
                getCourseName={getCourseName}
                getCourseCode={getCourseCode}
                fetchData={fetchData} // If admin dashboard needs to refresh data
              />
            ) : (
              <Navigate to="/login" replace />
            )}
          />

          <Route path="*" element={<div>Page Not Found</div>} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;