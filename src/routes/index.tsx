import { Navigate, Route, Routes } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  Home,
  Login,
  PetDetails,
  Register,
  MyAdoptions,
  ManageAdoptions,
} from '../pages';
import { ProtectedRoute } from './ProtectedRoute';
import { MainLayout } from '../components/layouts';
import type { RootState } from '../store';

const HomeRoute = () => {
  const { user, isAuthenticated } = useSelector(
    (state: RootState) => state.auth,
  );

  if (isAuthenticated && user?.role === 'admin') {
    return <Navigate to="/manage-adoptions" replace />;
  }

  return <Home />;
};

export const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Public Routes */}
        <Route path="/" element={<HomeRoute />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/pets/:id" element={<PetDetails />} />

        {/* Protected Routes for All Authenticated Users */}
        <Route element={<ProtectedRoute allowedRoles={['user', 'admin']} />}>
          <Route path="/" element={<HomeRoute />} />
          <Route path="/pets/:id" element={<PetDetails />} />
          <Route path="/my-adoptions" element={<MyAdoptions />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/manage-adoptions" element={<ManageAdoptions />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Route>
    </Routes>
  );
};
