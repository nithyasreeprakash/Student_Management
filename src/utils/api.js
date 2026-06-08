import axios from 'axios';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token here if needed
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const message = error.response.data?.message || `Error: ${error.response.status}`;
      return Promise.reject(new Error(message));
    } else if (error.request) {
      return Promise.reject(new Error('Network error. Please check your connection.'));
    } else {
      return Promise.reject(new Error(error.message));
    }
  }
);

// Courses list for mock data
export const COURSES = [
  'Computer Science', 'Data Science', 'Mathematics', 'Physics',
  'Engineering', 'Business Administration', 'Psychology', 'Biology',
  'Chemistry', 'Economics', 'Literature', 'History', 'Philosophy', 'Art & Design'
];

// Transform JSONPlaceholder users to students
const transformToStudent = (user, index = 0) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  course: COURSES[index % COURSES.length],
  age: 18 + (index % 10),
  phone: user.phone,
  gpa: (2.5 + Math.random() * 1.5).toFixed(2),
  enrollmentDate: new Date(2020 + (index % 4), index % 12, 1).toISOString().split('T')[0],
  status: ['Active', 'Active', 'Active', 'On Leave', 'Graduated'][index % 5],
});

// API functions
export const studentAPI = {
  // GET all students
  getAll: async () => {
    const response = await api.get('/users');
    return response.data.map((user, index) => transformToStudent(user, index));
  },

  // GET single student
  getById: async (id) => {
    const response = await api.get(`/users/${id}`);
    return transformToStudent(response.data, id - 1);
  },

  // POST create student
  create: async (studentData) => {
    const response = await api.post('/users', studentData);
    // JSONPlaceholder returns id: 11 for all POSTs, so we simulate a real ID
    return {
      ...studentData,
      id: response.data.id || Date.now(),
    };
  },

  // PUT update student
  update: async (id, studentData) => {
    const response = await api.put(`/users/${id}`, studentData);
    return { ...studentData, id };
  },

  // DELETE student
  delete: async (id) => {
    await api.delete(`/users/${id}`);
    return id;
  },
};

export default api;
