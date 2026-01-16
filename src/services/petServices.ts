import type { QueryFunctionContext } from '@tanstack/react-query';
import type {
  FilterObject,
  PetDetailsResponse,
  PetsResponse,
  AdoptionsResponse,
  Pet,
  Adoption,
  SpeciesResponse,
  BreedResponse,
} from '../types';
import { apiService } from '../utils/apiService';
import { sanitizeFilters } from '../utils/func';

export class PetServices {
  async getAllPets({ queryKey }: QueryFunctionContext): Promise<PetsResponse> {
    const [, params] = queryKey;
    const sanitizedParams = sanitizeFilters(params as FilterObject);
    const response = await apiService.get<PetsResponse>('/pets', {
      params: sanitizedParams,
    });
    return response.data;
  }

  async getAllAvailablePets({
    queryKey,
  }: QueryFunctionContext): Promise<PetsResponse> {
    const [, params] = queryKey;
    const sanitizedParams = sanitizeFilters(params as FilterObject);
    const response = await apiService.get<PetsResponse>('/pets/available', {
      params: sanitizedParams,
    });
    return response.data;
  }

  async getPetById({
    queryKey,
  }: QueryFunctionContext): Promise<PetDetailsResponse> {
    const [, id] = queryKey;
    const response = await apiService.get<PetDetailsResponse>(`/pets/${id}`);
    return response.data;
  }

  async adoptPet(id: string | number, message: string): Promise<void> {
    await apiService.post(`/adoptions`, { petId: id, message });
  }

  async createPet(data: FormData | Partial<Pet>): Promise<Pet> {
    const response = await apiService.post<Pet>('/pets', data);
    return response.data;
  }

  async updatePet(id: string, data: FormData | Partial<Pet>): Promise<Pet> {
    const response = await apiService.put<Pet>(`/pets/${id}`, data);
    return response.data;
  }

  async deletePet(id: string): Promise<void> {
    await apiService.delete(`/pets/${id}`);
  }

  async updateAdoptionStatus(
    id: string,
    status: 'approved' | 'rejected',
  ): Promise<Adoption> {
    const response = await apiService.put<Adoption>(`/adoptions/${id}/status`, {
      status,
    });
    return response.data;
  }

  async getMyAdoptions(): Promise<AdoptionsResponse> {
    const response = await apiService.get<AdoptionsResponse>('/adoptions');
    return response.data;
  }

  async getAdoptionById(): Promise<AdoptionsResponse> {
    const response = await apiService.get<AdoptionsResponse>(`/adoptions/user`);
    return response.data;
  }

  async getSpecies(): Promise<SpeciesResponse> {
    const response = await apiService.get<SpeciesResponse>('/pets/species');
    return response.data;
  }

  async getBreeds(): Promise<BreedResponse> {
    const response = await apiService.get<BreedResponse>('/pets/breeds');
    return response.data;
  }
}

export const petServices = new PetServices();
