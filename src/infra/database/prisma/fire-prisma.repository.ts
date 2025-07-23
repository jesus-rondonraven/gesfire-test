// src/infra/database/prisma/fire-prisma.repository.ts

import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { FireRepository } from 'src/domain/fire/repositories/fire.repository';
import { Fire } from 'src/domain/fire/entities/fire.entity';

@Injectable()
export class FirePrismaRepository implements FireRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(fire: Omit<Fire, 'id'>): Promise<Fire> {
    return this.prisma.fire.create({ data: fire });
  }

  async findAll(): Promise<Fire[]> {
    return this.prisma.fire.findMany();
  }

  async findById(id: string): Promise<Fire | null> {
    return this.prisma.fire.findUnique({
      where: { id: Number(id) },
    });
  }

  async update(id: string, data: Partial<Fire>): Promise<Fire> {
    return this.prisma.fire.update({
      where: { id: Number(id) },
      data,
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.fire.delete({
      where: { id: Number(id) },
    });
  }
}
