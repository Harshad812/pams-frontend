import { Navigate, Route, Routes } from 'react-router-dom';
import { Home, Login, PetDetails, Register } from '../pages';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/pets/:id" element={<PetDetails />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};
