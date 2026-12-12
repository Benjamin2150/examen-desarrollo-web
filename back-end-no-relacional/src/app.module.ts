import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AsignaturaModule } from './collections/asignatura/asignatura.module.js';
import { EdificioModule } from './collections/edificio/edificio.module.js';
import { HorarioModule } from './collections/horario/horario.module.js';
import { SalaModule } from './collections/sala/sala.module.js';
import { SeccionModule } from './collections/seccion/seccion.module.js';
import { DatabaseModule } from './database/database.module.js';
import { ReporteModule } from './collections/reporte/reporte.module.js';
import { MiHorarioModule } from './collections/mi-horario/mi-horario.module.js';
@Module({
  imports: [
    DatabaseModule,
    AsignaturaModule,
    EdificioModule,
    HorarioModule,
    SalaModule,
    SeccionModule,
    ReporteModule,
    MiHorarioModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
