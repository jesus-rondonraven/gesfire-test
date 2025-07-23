import { Fire } from '../entities/fire.entity';

export abstract class FireRepository {
  abstract create(fire: Omit<Fire, 'id'>): Promise<Fire>;
  abstract findAll(): Promise<Fire[]>;
  abstract findById(id: string): Promise<Fire | null>;
  abstract update(id: string, fire: Partial<Omit<Fire, 'id'>>): Promise<Fire>;
  abstract delete(id: string): Promise<void>;
}
