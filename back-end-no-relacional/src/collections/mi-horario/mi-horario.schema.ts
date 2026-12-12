
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type MiHorarioDocument = HydratedDocument<MiHorario>;

@Schema({
  collection: 'MiHorario',
  versionKey: false,
})
export class MiHorario {
  @Prop({ required: true, unique: true })
  correo: string;

  @Prop({
    type: [Number],
    ref: 'Seccion',
    default: [],
  })
  secciones: number[];
}

export const MiHorarioSchema =
  SchemaFactory.createForClass(MiHorario);
