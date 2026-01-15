import { apiService } from '../utils/apiService';

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export class AuthService {
  async register(payload: RegisterPayload) {
    const response = await apiService.post('/auth/register', payload);
    return response.data;
  }

  async login(payload: Pick<RegisterPayload, 'email' | 'password'>) {
    const response = await apiService.post('/auth/login', payload);
    return response.data;
  }
}
