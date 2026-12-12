import CodeBlock from "@/components/docs/CodeBlock";

export default function DIPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Dependency Injection</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Syntera Frame&apos;s powerful DI system manages object creation and wiring automatically.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Constructor Injection</h2>
      <CodeBlock
        code={`@Injectable()
export class UsersService {
  constructor(
    private readonly dbService: DatabaseService,
    private readonly mailService: MailService,
    @Inject('CONFIG') private readonly config: AppConfig,
  ) {}
}`}
        filename="users.service.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Provider Registration</h2>
      <CodeBlock
        code={`@Module({
  providers: [
    UsersService,                                // Standard
    { provide: 'CONFIG', useValue: appConfig },  // Value
    { provide: Logger, useClass: FileLogger },   // Class
    {                                            // Factory
      provide: 'DB',
      useFactory: (config: ConfigService) => createPool(config.get('DB_URL')),
      inject: [ConfigService],
    },
  ],
})`}
        filename="app.module.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Async Providers</h2>
      <CodeBlock
        code={`{
  provide: 'ASYNC_CONNECTION',
  useFactory: async (config: ConfigService) => {
    const connection = await createConnection({
      host: config.get('DB_HOST'),
      port: config.get('DB_PORT'),
    });
    await connection.synchronize();
    return connection;
  },
  inject: [ConfigService],
}`}
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Circular Dependencies</h2>
      <CodeBlock
        code={`@Injectable()
export class ServiceA {
  constructor(
    @Inject(forwardRef(() => ServiceB))
    private serviceB: ServiceB,
  ) {}
}`}
        lang="typescript"
      />
    </div>
  );
}
