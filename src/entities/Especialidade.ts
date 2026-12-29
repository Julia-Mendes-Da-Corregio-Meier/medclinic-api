import{
    Entity,
    PrimaryGeneratedColumn,
    Column,
} from 'typeorm'

@Entity('especialidades')
export class Especialidade {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({unique: true, length: 100})
    nome!: string;

    @Column({type: 'text', nullable: true})
    descricao!: string | null
}