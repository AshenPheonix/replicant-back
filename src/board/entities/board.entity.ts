import { Message } from "src/message/entities/message.entity";
import { Server } from "src/server/entities/server.entity";
import { Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Board {
    @PrimaryGeneratedColumn()
    id: number;

    @OneToMany(() => Server, (server) => server.roles)
    security: Server[];
    
    @OneToMany(() => Message, (message) => message.board)
    history: Message[];
}
