import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { EdificioService } from './edificio.service.js';
import { AdminGuard } from '../auth/admin.guard.js';

@Controller('edificio')
export class EdificioController {
  constructor(private readonly edificioService: EdificioService) {}

  @Get()
  findAll() {
    return this.edificioService.findAll();
  }


 
@Post()
@UseGuards(AdminGuard)
create(@Body() data: { nombre: string; direccion: string }) {
  return this.edificioService.create(data);
}
}