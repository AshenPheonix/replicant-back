import { Server } from 'src/server/entities/server.entity';
import { Column, Entity, OneToMany, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    username: string;
    
    @Column()
    password: string;
    
    @OneToMany(() => User, (user) => user.id)
    friends: User[];
    
    @Column()
    email?: string;

    @Column()
    userId: string;

    @Column({ default: [] })
    phoneNumber: string[];

    @OneToMany(() => Server, (server) => server.id)
    allowed: Server[];

    @OneToOne(() => pic, (pic) => pic.id)
    profilePic: pic;

    @Column({ default: false })
    block: boolean;

    @OneToMany(() => Server, (Server) => Server.id)
    blockedFrom: Server[];
    
    @OneToMany(() => Server, (server) => server.id)
    OwnedServers: Server;
}

