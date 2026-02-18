import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { User } from './user/entities/user.entity';
import { ServerModule } from './server/server.module';
import { Server } from './server/entities/server.entity';
import { BoardModule } from './board/board.module';
import { MessageModule } from './message/message.module';
import { CallModule } from './call/call.module';

@Module({
    imports: [
        UserModule, 
        ConfigModule.forRoot({
            envFilePath: '.env',
        }),
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
                type: 'postgres',
                host: config.getOrThrow<string>('DB_HOST'),
                port: config.getOrThrow<number>('DB_PORT'),
                username: config.getOrThrow<string>('DB_USER'),
                password: config.getOrThrow<string>('DB_PASSWORD'),
                database: config.getOrThrow<string>('DB_NAME'),
                entities: [User, Server],
            }),
        }),
        ServerModule,
        BoardModule,
        MessageModule,
        CallModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
