import{
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany,
} from 'typeorm'

import { Medico } from './Medico';
@Entity('especialidades')
export class Especialidade {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({unique: true, length: 100})
    nome!: string;

    @Column({type: 'text', nullable: true})
    descricao!: string | null

    @OneToMany(
        () => Medico,
        (medico) => medico.especialidade
    )
    medicos!: Medico[]
}