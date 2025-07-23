import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { FireRepository } from 'src/domain/fire/repositories/fire.repository';
import { FirePrismaRepository } from './fire-prisma.repository';

@Module({
  providers: [
    PrismaService,
    {
      provide: FireRepository,
      useClass: FirePrismaRepository,
    },
  ],
  exports: [FireRepository],
})
export class FireInfraModule {}
