// src/application/use-cases/get-all-fires.use-case.ts
import { Injectable } from '@nestjs/common';
import { FireRepository } from 'src/domain/fire/repositories/fire.repository';
import { Fire } from 'src/domain/fire/entities/fire.entity';

@Injectable()
export class GetAllFiresUseCase {
  constructor(private readonly fireRepository: FireRepository) {}

  async execute(): Promise<Fire[]> {
    return this.fireRepository.findAll();
  }
}
