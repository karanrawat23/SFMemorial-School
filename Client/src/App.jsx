import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import LoadingState from './components/ui/LoadingState';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './context/useAuth';

const Login = lazy(() => import('./pages/Login'));
const PublicLayout = lazy(() => import('./layouts/PublicLayout'));
const Home = lazy(() => import('./pages/Public/Home'));
const About = lazy(() => import('./pages/Public/About'));
const Contact = lazy(() => import('./pages/Public/Contact'));
const AdminDashboard = lazy(() => import('./pages/Admin/AdminDashboard'));
const NoticeBoard = lazy(() => import('./pages/Admin/NoticeBoard'));
const Attendance = lazy(() => import('./pages/Admin/Attendance'));
const Teachers = lazy(() => import('./pages/Admin/Teachers'));
const Fees = lazy(() => import('./pages/Admin/Fees'));
const StudentLogin = lazy(() => import('./pages/Student/StudentLogin'));
const StudentDashboard = lazy(() => import('./pages/Student/StudentDashboard'));

const PrivateRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-app px-6 py-10">
        <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center justify-center">
          <LoadingState label="Verifying your session..." />
        </div>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
};

const StudentPrivateRoute = ({ children }) => {
  const studentToken = localStorage.getItem('studentToken');
  const studentId = localStorage.getItem('studentId');

  if (!studentToken || !studentId) {
    return <Navigate to="/student/login" replace />;
  }

  return children;
};

function RouteFallback() {
  return (
    <div className="min-h-screen bg-app px-6 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center justify-center">
        <LoadingState label="Preparing the next view..." />
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: '18px',
            background: '#ffffff',
            color: '#152118',
            boxShadow: '0 18px 45px rgba(17, 34, 24, 0.12)',
          },
        }}
      />
      <BrowserRouter>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<PublicLayout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
            </Route>

            <Route path="/login" element={<Login />} />
            <Route
              path="/admin"
              element={(
                <PrivateRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </PrivateRoute>
              )}
            />
            <Route
              path="/admin/notices"
              element={(
                <PrivateRoute allowedRoles={['admin']}>
                  <NoticeBoard />
                </PrivateRoute>
              )}
            />
            <Route
              path="/admin/attendance"
              element={(
                <PrivateRoute allowedRoles={['admin']}>
                  <Attendance />
                </PrivateRoute>
              )}
            />
            <Route
              path="/admin/teachers"
              element={(
                <PrivateRoute allowedRoles={['admin']}>
                  <Teachers />
                </PrivateRoute>
              )}
            />
            <Route
              path="/admin/fees"
              element={(
                <PrivateRoute allowedRoles={['admin']}>
                  <Fees />
                </PrivateRoute>
              )}
            />

            <Route path="/student/login" element={<StudentLogin />} />
            <Route
              path="/student/dashboard"
              element={(
                <StudentPrivateRoute>
                  <StudentDashboard />
                </StudentPrivateRoute>
              )}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
