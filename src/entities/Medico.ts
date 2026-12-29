import{
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
}from 'typeorm';

import { Especialidade } from './Especialidade';;

@Entity('medicos')
export class Medico {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({length: 150})
    nome!: string;

    @Column({unique: true, length:20})
    crm!: string;

    @Column({unique: true, length:150})
    email!: string;

    @Column({length:20})
    telefone!: string;

    @ManyToOne(
        () => Especialidade,
        {nullable: false, onDelete: 'RESTRICT'},
    )
    @JoinColumn({name: 'especialidadeId'})
    especialidade!: Especialidade
}