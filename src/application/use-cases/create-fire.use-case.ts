import { Injectable } from '@nestjs/common';
import { FireRepository } from 'src/domain/fire/repositories/fire.repository';
import { Fire } from 'src/domain/fire/entities/fire.entity';

@Injectable()
export class CreateFireUseCase {
  constructor(private readonly fireRepository: FireRepository) {}

  async execute(data: Omit<Fire, 'id'>): Promise<Fire> {
    return this.fireRepository.create(data);
  }
}
