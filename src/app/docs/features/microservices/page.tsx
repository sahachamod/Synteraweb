import CodeBlock from "@/components/docs/CodeBlock";

export default function MicroservicesPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Microservices</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Build distributed systems with built-in support for TCP, Redis, NATS, MQTT, Kafka, gRPC, and RabbitMQ transports.
      </p>

      <CodeBlock code="$ npm install @syntera/microservices" />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Creating a Microservice</h2>
      <CodeBlock
        code={`import { SynteraFactory } from '@syntera/core';
import { Transport, MicroserviceOptions } from '@syntera/microservices';

async function bootstrap() {
  const app = await SynteraFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.TCP,
      options: { host: '0.0.0.0', port: 3001 },
    },
  );
  await app.listen();
}
bootstrap();`}
        filename="main.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Message Patterns</h2>
      <CodeBlock
        code={`import { Controller } from '@syntera/common';
import { MessagePattern, EventPattern, Payload } from '@syntera/microservices';

@Controller()
export class OrdersController {
  @MessagePattern({ cmd: 'create_order' })
  createOrder(@Payload() data: CreateOrderDto) {
    return this.ordersService.create(data);
  }

  @EventPattern('order_created')
  handleOrderCreated(@Payload() data: Order) {
    this.notificationService.sendConfirmation(data);
  }
}`}
        filename="orders.controller.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Transport Options</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 font-semibold text-navy">Transport</th>
              <th className="text-left px-4 py-3 font-semibold text-navy">Use Case</th>
            </tr>
          </thead>
          <tbody className="text-[13px]">
            {[
              ["TCP", "Simple point-to-point communication"],
              ["Redis", "Pub/sub messaging with persistence"],
              ["NATS", "High-performance cloud-native messaging"],
              ["MQTT", "IoT and lightweight messaging"],
              ["Kafka", "Event streaming at scale"],
              ["gRPC", "High-performance RPC with protobuf"],
              ["RabbitMQ", "Enterprise message queuing"],
            ].map(([t, d]) => (
              <tr key={t} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{t}</td>
                <td className="px-4 py-2.5 text-gray-500">{d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
