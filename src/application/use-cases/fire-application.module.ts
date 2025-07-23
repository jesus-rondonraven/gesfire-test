import { Module } from '@nestjs/common';
import { CreateFireUseCase } from './create-fire.use-case';
import { GetAllFiresUseCase } from './get-all-fires.use-case';
import { GetFireByIdUseCase } from './get-fire-by-id.use-case';
import { UpdateFireUseCase } from './update-fire.use-case';
import { DeleteFireUseCase } from './delete-fire.use-case';
import { FireInfraModule } from 'src/infra/database/prisma/fire-infra.module';

@Module({
  imports: [FireInfraModule],
  providers: [
    CreateFireUseCase,
    GetAllFiresUseCase,
    GetFireByIdUseCase,
    UpdateFireUseCase,
    DeleteFireUseCase,
  ],
  exports: [
    CreateFireUseCase,
    GetAllFiresUseCase,
    GetFireByIdUseCase,
    UpdateFireUseCase,
    DeleteFireUseCase,
  ],
})
export class FireApplicationModule {}
