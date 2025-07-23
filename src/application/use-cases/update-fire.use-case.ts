// src/application/use-cases/update-fire.use-case.ts
import { Injectable } from '@nestjs/common';
import { FireRepository } from 'src/domain/fire/repositories/fire.repository';
import { Fire } from 'src/domain/fire/entities/fire.entity';

@Injectable()
export class UpdateFireUseCase {
  constructor(private readonly fireRepository: FireRepository) {}

  async execute(id: string, data: Partial<Fire>): Promise<Fire> {
    return this.fireRepository.update(id, data);
  }
}
