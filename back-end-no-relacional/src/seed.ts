
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { EdificioService } from './collections/edificio/edificio.service.js';
import { SalaService } from './collections/sala/sala.service.js';
import { AsignaturaService } from './collections/asignatura/asignatura.service.js';
import { SeccionService } from './collections/seccion/seccion.service.js';
import { HorarioService } from './collections/horario/horario.service.js';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);

  try {
    const edificios = app.get(EdificioService);
    const salas = app.get(SalaService);
    const asignaturas = app.get(AsignaturaService);
    const secciones = app.get(SeccionService);
    const horarios = app.get(HorarioService);

    const datosSalas = [
      { numero: '101', piso: 1, edificio: 'Edificio A', direccion: 'Campus Valparaiso A' },
      { numero: '102', piso: 1, edificio: 'Edificio A', direccion: 'Campus Valparaiso A' },
      { numero: '201', piso: 2, edificio: 'Edificio B', direccion: 'Campus Valparaiso B' },
      { numero: '202', piso: 2, edificio: 'Edificio B', direccion: 'Campus Valparaiso B' },
    ];

    // Crear las salas y sus edificios si no existen.
    const idsSalas: Record<string, string> = {};

    for (const sala of datosSalas) {
      const existentes = await salas.findAll();

      const existente = existentes.find(
        (item) =>
          item.numero === sala.numero &&
          item.piso === sala.piso &&
          item.edificio === sala.edificio &&
          item.direccion === sala.direccion,
      );

      const registro = existente ?? (await salas.create(sala));

      idsSalas[sala.numero] = registro.id;
    }

    const datosClases = [
      {
        codigo: 'INF101',
        asignatura: 'Desarrollo Web',
        seccion: 1,
        profesor: 'Carlos Rojas',
        dia: 'Lunes',
        inicio: '08:30',
        fin: '10:00',
        sede: 'Valparaiso',
        salaId: idsSalas['101'],
      },
      {
        codigo: 'INF102',
        asignatura: 'Bases de Datos',
        seccion: 1,
        profesor: 'Maria Gonzalez',
        dia: 'Lunes',
        inicio: '08:30',
        fin: '10:00',
        sede: 'Valparaiso',
        salaId: idsSalas['102'],
      },
      {
        codigo: 'INF103',
        asignatura: 'Ingenieria de Software',
        seccion: 1,
        profesor: 'Pedro Silva',
        dia: 'Lunes',
        inicio: '10:00',
        fin: '11:30',
        sede: 'Valparaiso',
        salaId: idsSalas['201'],
      },
      {
        codigo: 'INF101',
        asignatura: 'Desarrollo Web',
        seccion: 2,
        profesor: 'Carlos Rojas',
        dia: 'Martes',
        inicio: '08:30',
        fin: '10:00',
        sede: 'Valparaiso',
        salaId: idsSalas['202'],
      },
      {
        codigo: 'INF102',
        asignatura: 'Bases de Datos',
        seccion: 2,
        profesor: 'Maria Gonzalez',
        dia: 'Martes',
        inicio: '10:00',
        fin: '11:30',
        sede: 'Valparaiso',
        salaId: idsSalas['101'],
      },
    ];

    // Crear las clases solamente si no existen.
    for (const clase of datosClases) {
      const existentes = await secciones.findAll();

      const existe = existentes.some(
        (item) =>
          item.codigo === clase.codigo &&
          item.seccion === clase.seccion &&
          item.dia === clase.dia &&
          item.inicio === clase.inicio &&
          item.fin === clase.fin &&
          item.salaId === clase.salaId,
      );

      if (!existe) {
        await secciones.create(clase);
        console.log('Clase creada:', clase.asignatura, clase.dia);
      }
    }

    console.log('\nCarga de datos finalizada');
    console.table({
      Edificios: (await edificios.findAll()).length,
      Salas: (await salas.findAll()).length,
      Asignaturas: (await asignaturas.findAll()).length,
      Clases: (await secciones.findAll()).length,
      Horarios: (await horarios.findAll()).length,
    });
  } finally {
    await app.close();
  }
}

seed().catch((error) => {
  console.error('Error al cargar los datos:', error);
  process.exitCode = 1;
});
