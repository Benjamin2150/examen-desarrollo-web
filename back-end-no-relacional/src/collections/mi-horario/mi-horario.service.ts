
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';
import { MiHorario } from './mi-horario.schema.js';
import { SeccionService } from '../seccion/seccion.service.js';

@Injectable()
export class MiHorarioService {
  constructor(
    @InjectModel(MiHorario.name)
    private readonly horarios: Model<MiHorario>,
    private readonly secciones: SeccionService,
  ) {}

  async findAll(correo: string): Promise<number[]> {
    const horario = await this.horarios
      .findOne({ correo })
      .lean()
      .exec();

    return horario?.secciones ?? [];
  }

  async create(
    correo: string,
    seccionId: number,
  ): Promise<number[]> {
    this.validarId(seccionId);

    const clases = await this.secciones.findAll();

    const nuevasClases = clases.filter(
      (clase) => Number(clase.id.split(':')[0]) === seccionId,
    );

    if (nuevasClases.length === 0) {
      throw new NotFoundException('La sección no existe.');
    }

    const guardadas = await this.findAll(correo);

    if (guardadas.includes(seccionId)) {
      return guardadas;
    }

    const clasesGuardadas = clases.filter(
      (clase) =>
        guardadas.includes(Number(clase.id.split(':')[0])),
    );

    for (const nueva of nuevasClases) {
      const conflicto = clasesGuardadas.find(
        (guardada) =>
          nueva.dia === guardada.dia &&
          nueva.inicio < guardada.fin &&
          nueva.fin > guardada.inicio,
      );

      if (conflicto) {
        throw new ConflictException(
          `No puedes guardar ${nueva.asignatura} porque tiene un tope de horario con ${conflicto.asignatura}.`,
        );
      }
    }

    await this.horarios.updateOne(
      { correo },
      {
        $setOnInsert: { correo },
        $addToSet: { secciones: seccionId },
      },
      { upsert: true },
    );

    return this.findAll(correo);
  }

  async delete(
    correo: string,
    seccionId: number,
  ): Promise<number[]> {
    this.validarId(seccionId);

    await this.horarios.updateOne(
      { correo },
      {
        $pull: { secciones: seccionId },
      },
    );

    return this.findAll(correo);
  }

  private validarId(id: number): void {
    if (!Number.isSafeInteger(id) || id < 1) {
      throw new BadRequestException(
        'El identificador de sección no es válido.',
      );
    }
  }
}
