import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import bcrypt from 'bcrypt';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User) private userRepository: Repository<User>,
    ) {}

    async create(createUserDto: CreateUserDto) {
        const salting = 20;

        const test = this.findOneByName(createUserDto.name);
        if (test) return false;
        const password = await bcrypt.hash(createUserDto.pass, salting);

        const temp = this.userRepository.create({
            username: createUserDto.name,
            password: password,
            email: '',
            userId: '',
            phoneNumber: [],
        });
        const fromServer = await this.userRepository.save(temp);
        fromServer.userId = `${fromServer.username}${fromServer.id.toString().padStart(4, '0').slice(-5)};`
        await this.userRepository.save(fromServer);
        return { answer: true, userId: fromServer.userId };
    }

    findAll() {
        return this.userRepository.find();
    }

    findOneById(id: number) {
        return this.userRepository.findOneBy({ id });
    }

    findOneByName(user: string): boolean {
        return this.userRepository.findOneBy({ username: user }) !== null;
    }

    async removeFriend(id: number, friendId: number) {
        const user = await this.userRepository.findOneBy({ id });
        if (!user) return false;
        user.friends = user.friends.filter((friend) => friend.id !== friendId);
        await this.userRepository.save(user);
        return true;
    }

    async addFriend(id: number, friendId: number) {
        const user = await this.userRepository.findOneBy({ id });
        if (!user) return false;
        const friend = await this.userRepository.findOneBy({ id: friendId });
        if (!friend) return false;
        if (user.friends.find(f => f.id === friendId)) return false;
        user.friends.push(friend);
        await this.userRepository.save(user);
        return true;
    }

    async remove(id: number) {
        await this.userRepository.update(id, { block: true });
    }

    async kick(id: number, server: number) {
        const user = await this.userRepository.findOneBy({ id });
        if (!user) return false;
        const blocked = user.blockedFrom;
        blocked.push(server);
        await this.userRepository.update(id, { blockedFrom: blocked });
    }
}
