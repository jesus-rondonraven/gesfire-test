import { Module } from '@nestjs/common';
import { FireService } from './fire.service';
import { FireController } from './fire.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [FireController],
  providers: [FireService, PrismaService],
})
export class FireModule {}
