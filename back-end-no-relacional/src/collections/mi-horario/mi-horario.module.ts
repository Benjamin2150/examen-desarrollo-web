
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { StudentGuard } from '../auth/student.guard.js';
import { SeccionModule } from '../seccion/seccion.module.js';
import { MiHorario, MiHorarioSchema } from './mi-horario.schema.js';
import { MiHorarioController } from './mi-horario.controller.js';
import { MiHorarioService } from './mi-horario.service.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: MiHorario.name,
        schema: MiHorarioSchema,
      },
    ]),
    SeccionModule,
  ],
  controllers: [MiHorarioController],
  providers: [MiHorarioService, StudentGuard],
})
export class MiHorarioModule {}

