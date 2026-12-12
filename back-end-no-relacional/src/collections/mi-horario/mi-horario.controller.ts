
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { StudentGuard } from '../auth/student.guard.js';
import type { StudentRequest } from '../auth/student.guard.js';
import { MiHorarioService } from './mi-horario.service.js';

@Controller('mi-horario')
@UseGuards(StudentGuard)
export class MiHorarioController {
  constructor(
    private readonly miHorarioService: MiHorarioService,
  ) {}

  @Get()
  findAll(@Req() request: StudentRequest) {
    return this.miHorarioService.findAll(
      request.estudianteCorreo,
    );
  }

  @Post()
  create(
    @Req() request: StudentRequest,
    @Body('seccionId', ParseIntPipe) seccionId: number,
  ) {
    return this.miHorarioService.create(
      request.estudianteCorreo,
      seccionId,
    );
  }

  @Delete(':id')
  delete(
    @Req() request: StudentRequest,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.miHorarioService.delete(
      request.estudianteCorreo,
      id,
    );
  }
}
