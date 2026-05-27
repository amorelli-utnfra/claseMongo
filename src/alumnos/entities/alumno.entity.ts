import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema()
export class Alumno {
    @Prop({required: true, default: 'Sin nombre'})
    nombre: string;

    @Prop({required: true, default: 'Sin apellido'})
    apellido: string;

    @Prop({required: true, default: 0})
    edad: number;

    @Prop({required: true, default: 0})
    legajo: number;
}

export const AlumnoSchema = SchemaFactory.createForClass(Alumno);
