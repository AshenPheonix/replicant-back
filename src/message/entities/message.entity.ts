import { Board } from "src/board/entities/board.entity";
import { User } from "src/user/entities/user.entity";
import { 
    Entity, 
    Column, 
    ManyToOne, 
    OneToMany, 
    PrimaryGeneratedColumn 
} from "typeorm";

@Entity()
export class Message {
    @PrimaryGeneratedColumn()
    id: number;

    @OneToMany(() => Board, (board) => board.history)
    board: Board;

    @ManyToOne(() => User, (user) => user.id)
    user: User;

    @Column()
    content: string;
};
