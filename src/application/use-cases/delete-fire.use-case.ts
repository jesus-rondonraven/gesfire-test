// src/application/use-cases/delete-fire.use-case.ts
import { Injectable } from '@nestjs/common';
import { FireRepository } from 'src/domain/fire/repositories/fire.repository';

@Injectable()
export class DeleteFireUseCase {
  constructor(private readonly fireRepository: FireRepository) {}

  async execute(id: string): Promise<void> {
    return this.fireRepository.delete(id);
  }
}
