import { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway } from '@nestjs/websockets';
import { Socket } from 'socket.io';
import { UserService } from 'src/user/user.service';

@WebSocketGateway()
export class CallGateway {
  
  constructor(private userService: UserService) {}

  @SubscribeMessage('logon')
  async handleMessage(
    @ConnectedSocket() client: Socket, 
    @MessageBody() data:{servername: string, boardname: string, userId: number, id: number}) {
      let user = await this.userService.findOneById(data.userId);
      if(data?.userId === undefined || user === null){
        client.emit('login', `missing client id, cannot connect`);
      } else if ( user.blockedFrom.filter((server) => server.id === data.id).length > 0 ){
        client.emit('login', `user is blocked from this server`);
      } else
        this.connect(data.servername, data.boardname, client)
  }

  connect(servername: any, boardname: any, client: Socket){
    const location = this.getCallLocation(servername, boardname);
    client.join(location);
    client.emit('logon', location);
  }

  @SubscribeMessage('remove')
  handleRemove(
    @ConnectedSocket() client: Socket, 
    @MessageBody() data:{ 
        locstring: string, 
        who: string | 'self'
      }
    ) {
      if(data.who === 'self' || data.who === client.id){
      client.leave(data.locstring);
     } else {
      client.to(data.locstring).emit('remove', data.who);
    }
  }

  getCallLocation(serverName:string, boardName: string){
    return `${serverName}:${boardName}`;
  }
}
