// src/interfaces/http/controllers/fire.controller.ts
import {
  Body,
  Controller,
  Post,
  Get,
  Param,
  Patch,
  Delete,
} from '@nestjs/common';

import { CreateFireUseCase } from 'src/application/use-cases/create-fire.use-case';
import { GetAllFiresUseCase } from 'src/application/use-cases/get-all-fires.use-case';
import { GetFireByIdUseCase } from 'src/application/use-cases/get-fire-by-id.use-case';
import { UpdateFireUseCase } from 'src/application/use-cases/update-fire.use-case';
import { DeleteFireUseCase } from 'src/application/use-cases/delete-fire.use-case';

import { CreateFireDto } from 'src/application/dto/create-fire.dto';
import { UpdateFireDto } from 'src/application/dto/update-fire.dto';
import { Fire } from 'src/domain/fire/entities/fire.entity';

@Controller('fires')
export class FireController {
  constructor(
    private readonly createFireUseCase: CreateFireUseCase,
    private readonly getAllFiresUseCase: GetAllFiresUseCase,
    private readonly getFireByIdUseCase: GetFireByIdUseCase,
    private readonly updateFireUseCase: UpdateFireUseCase,
    private readonly deleteFireUseCase: DeleteFireUseCase,
  ) {}

  @Post()
  async create(@Body() body: CreateFireDto): Promise<Fire> {
    return this.createFireUseCase.execute({
      ...body,
      reportedAt: new Date(),
    });
  }

  @Get()
  async findAll(): Promise<Fire[]> {
    return this.getAllFiresUseCase.execute();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Fire> {
    return this.getFireByIdUseCase.execute(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() body: UpdateFireDto,
  ): Promise<Fire> {
    return this.updateFireUseCase.execute(id, {
      ...body,
      severity: body.severity !== undefined ? Number(body.severity) : undefined,
      reportedAt:
        body.reportedAt !== undefined ? new Date(body.reportedAt) : undefined,
    });
  }
  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    return this.deleteFireUseCase.execute(id);
  }
}
