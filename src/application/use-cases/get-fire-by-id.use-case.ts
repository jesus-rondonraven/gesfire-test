// src/application/use-cases/get-fire-by-id.use-case.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { FireRepository } from 'src/domain/fire/repositories/fire.repository';
import { Fire } from 'src/domain/fire/entities/fire.entity';

@Injectable()
export class GetFireByIdUseCase {
  constructor(private readonly fireRepository: FireRepository) {}

  async execute(id: string): Promise<Fire> {
    const fire = await this.fireRepository.findById(id);
    if (!fire) {
      throw new NotFoundException(`Fire with ID ${id} not found`);
    }
    return fire;
  }
}
