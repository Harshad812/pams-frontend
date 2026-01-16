import { Outlet } from 'react-router-dom';
import { Header } from '../Header';

export const MainLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className="grow">
        <Outlet />
      </main>
    </div>
  );
};
