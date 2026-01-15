import { Navigate, Route, Routes } from 'react-router-dom';
import { Home, PetDetails } from '../pages';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/pets/:id" element={<PetDetails />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};
