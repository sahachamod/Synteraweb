import CodeBlock from "@/components/docs/CodeBlock";

export default function WebSocketsPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">WebSockets</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Build real-time applications with Syntera&apos;s WebSocket gateways.
      </p>

      <CodeBlock code="$ npm install @syntera/websockets @syntera/platform-socket.io" />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Gateway</h2>
      <CodeBlock
        code={`import {
  WebSocketGateway, WebSocketServer,
  SubscribeMessage, MessageBody, ConnectedSocket,
  OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect,
} from '@syntera/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({ cors: { origin: '*' } })
export class EventsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  handleConnection(client: Socket) {
    console.log(\`Client connected: \${client.id}\`);
  }

  handleDisconnect(client: Socket) {
    console.log(\`Client disconnected: \${client.id}\`);
  }

  @SubscribeMessage('message')
  handleMessage(
    @MessageBody() data: { text: string },
    @ConnectedSocket() client: Socket,
  ) {
    this.server.emit('message', {
      text: data.text,
      sender: client.id,
      timestamp: Date.now(),
    });
  }

  @SubscribeMessage('join-room')
  handleJoinRoom(
    @MessageBody() room: string,
    @ConnectedSocket() client: Socket,
  ) {
    client.join(room);
    this.server.to(room).emit('user-joined', client.id);
  }
}`}
        filename="events.gateway.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Client Example</h2>
      <CodeBlock
        code={`import { io } from 'socket.io-client';

const socket = io('http://localhost:3000');

socket.on('connect', () => console.log('Connected'));
socket.emit('message', { text: 'Hello!' });
socket.on('message', (data) => console.log(data));`}
        filename="client.ts"
        lang="typescript"
      />
    </div>
  );
}
