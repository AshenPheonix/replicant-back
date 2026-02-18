import { Message } from "src/message/entities/message.entity";
import { Server } from "src/server/entities/server.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Board {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({default: ''})
    displayName: string;

    @OneToMany(() => Server, (server) => server.roles)
    security: Server[];
    
    @OneToMany(() => Message, (message) => message.board)
    history?: Message[];

    @Column()
    type: `text` | `audio` | `blob`;

}
