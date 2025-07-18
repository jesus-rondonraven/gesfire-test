import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateFireDto } from './dto/create-fire.dto';
import { UpdateFireDto } from './dto/update-fire.dto';
import { Fire } from '@prisma/client';

@Injectable()
export class FireService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateFireDto) {
    const { location, severity } = data;
    return this.prisma.fire.create({
      data: { location, severity },
    });
  }

  findAll() {
    return this.prisma.fire.findMany();
  }

  findOne(id: number): Promise<Fire | null> {
    return this.prisma.fire.findUnique({ where: { id } });
  }

  update(id: number, data: UpdateFireDto): Promise<Fire> {
    return this.prisma.fire.update({ where: { id }, data });
  }

  remove(id: number): Promise<Fire> {
    return this.prisma.fire.delete({ where: { id } });
  }
}
