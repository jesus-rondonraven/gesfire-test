import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { FireService } from './fire.service';
import { CreateFireDto } from './dto/create-fire.dto';
import { UpdateFireDto } from './dto/update-fire.dto';

@Controller('fire')
export class FireController {
  constructor(private readonly fireService: FireService) {}

  @Post()
  create(@Body() createFireDto: CreateFireDto) {
    return this.fireService.create(createFireDto);
  }

  @Get()
  findAll() {
    return this.fireService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.fireService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateFireDto: UpdateFireDto) {
    return this.fireService.update(+id, updateFireDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.fireService.remove(+id);
  }
}
