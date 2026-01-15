import type { Pet } from '../types';
import { apiService } from '../utils/apiService';

export class PetServices {
  async getAllPets() {
    const response = await apiService.get('/pets');
    return response.data as Pet[];
  }
}
