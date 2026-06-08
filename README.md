# 🎓 EduTrack — Student Management System

A full-featured, modern Student Management System built with **React.js**, demonstrating:

- ✅ Complete CRUD operations via REST API (Axios)
- ✅ React Hooks (`useState`, `useEffect`, custom hooks)
- ✅ Search, filter, and pagination
- ✅ Form validation
- ✅ Dark/light mode toggle
- ✅ CSV export
- ✅ Toast notifications
- ✅ Loading skeletons & error handling
- ✅ Responsive design (mobile-first)
- ✅ Clean component-based architecture

---

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.js        # Top navigation bar with theme toggle
│   ├── Sidebar.js       # Left navigation sidebar
│   ├── Dashboard.js     # Stats cards + course/student summaries
│   ├── StudentModal.js  # Add/Edit student form modal
│   ├── DeleteDialog.js  # Confirmation dialog for deletion
│   ├── LoadingSkeleton.js # Shimmer loading placeholders
│   └── Pagination.js    # Page navigation component
├── pages/
│   ├── StudentsPage.js  # Main student management table
│   └── PlaceholderPage.js
├── hooks/
│   ├── useStudents.js   # Custom hook: CRUD + state management
│   └── usePagination.js # Custom hook: pagination logic
├── context/
│   └── ThemeContext.js  # Dark/light mode context
├── utils/
│   ├── api.js           # Axios instance + studentAPI functions
│   └── helpers.js       # CSV export, validation, avatar utils
├── App.js
└── index.css            # Global styles & CSS variables
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The app opens at **http://localhost:3000**

### Build for Production

```bash
npm run build
```

---

## 🔌 API Integration

This app uses **JSONPlaceholder** (`https://jsonplaceholder.typicode.com`) as a mock REST API.

The `studentAPI` in `src/utils/api.js` wraps:

| Method | Endpoint       | Action          |
|--------|---------------|-----------------|
| GET    | `/users`       | Fetch all students |
| GET    | `/users/:id`   | Fetch single student |
| POST   | `/users`       | Create student  |
| PUT    | `/users/:id`   | Update student  |
| DELETE | `/users/:id`   | Delete student  |

> **Note:** JSONPlaceholder is a read-only mock API. POST/PUT/DELETE calls succeed but don't persist. Local React state is updated immediately to simulate real behaviour.

To connect to a real API, update `BASE_URL` in `src/utils/api.js`.

---

## ✨ Features

### Dashboard
- Total students, courses, active count, average GPA
- Top 5 courses by enrollment (with progress bars)
- Recent students list with status badges

### Students Table
- Sortable columns with avatar + name/email cells
- Color-coded GPA badges (high/mid/low)
- Status badges (Active, On Leave, Graduated, Suspended)
- Search by name or email
- Filter by course and status
- Pagination (7 students per page)

### Add / Edit Student
- Modal form with validation
- Fields: Name, Email, Course, Age, GPA, Status, Enrollment Date
- Real-time error messages

### Delete Student
- Confirmation dialog before deletion
- Loading state during API call

### Extras
- 🌙 Dark/light mode (persisted in localStorage)
- 📥 CSV export of filtered students
- 🔔 Toast notifications for all actions
- 💀 Skeleton loading screens
- 📱 Fully responsive (mobile + desktop)

---

## 🛠️ Technologies

| Tech | Purpose |
|------|---------|
| React 18 | UI framework |
| Axios | HTTP client |
| react-hot-toast | Toast notifications |
| lucide-react | Icons |
| CSS Variables | Theming & dark mode |
| JSONPlaceholder | Mock REST API |

---

## 📝 Key Learning Concepts

1. **API Integration** — Axios with interceptors, error handling, loading states
2. **CRUD Operations** — Full Create/Read/Update/Delete with optimistic UI updates
3. **Custom Hooks** — `useStudents`, `usePagination` for clean separation of concerns
4. **Context API** — Theme management across the app
5. **Form Validation** — Client-side validation before API calls
6. **Component Architecture** — Reusable, single-responsibility components
7. **React Hooks** — `useState`, `useEffect`, `useMemo`, `useCallback`, `useContext`

---

## 📄 License

MIT — free to use for learning and projects.
