import { QueryClientProvider } from '@tanstack/react-query';
import { AppRoutes } from './routes';
import { queryClient } from './utils/queryClient';
import { Provider } from 'react-redux';
import { store } from './store';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <AppRoutes />
      </Provider>
    </QueryClientProvider>
  );
}

export default App;
