import { Board } from 'src/board/entities/board.entity';
import { User } from 'src/user/entities/user.entity';
import {
    Column,
    Entity,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Server {
    @PrimaryGeneratedColumn()
    id: number;
    
    @Column()
    name: string;

    @ManyToOne(() => User, (user) => user.OwnedServers)
    owner: User;

    @Column({ default: [] })
    roles: string[];

    @OneToMany(() => Board, (board) => board.server)
    boards: Board[];
}
