import CodeBlock from "@/components/docs/CodeBlock";

export default function ProvidersPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Providers</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Providers are the core of Syntera&apos;s dependency injection system. Services, repositories, factories, and helpers are all providers.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Basic Service</h2>
      <CodeBlock
        code={`import { Injectable } from '@syntera/common';

@Injectable()
export class UsersService {
  private users: User[] = [];

  create(data: CreateUserDto): User {
    const user = { id: Date.now().toString(), ...data };
    this.users.push(user);
    return user;
  }

  findAll(): User[] {
    return this.users;
  }

  findOne(id: string): User | undefined {
    return this.users.find(u => u.id === id);
  }
}`}
        filename="users.service.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Custom Providers</h2>
      <CodeBlock
        code={`// Value provider
{
  provide: 'API_KEY',
  useValue: process.env.API_KEY,
}

// Factory provider
{
  provide: 'DATABASE_CONNECTION',
  useFactory: async (config: ConfigService) => {
    return createConnection(config.get('DATABASE_URL'));
  },
  inject: [ConfigService],
}

// Class provider
{
  provide: LoggerService,
  useClass: process.env.NODE_ENV === 'production'
    ? ProductionLogger
    : DevelopmentLogger,
}

// Existing provider (alias)
{
  provide: 'AliasedService',
  useExisting: UsersService,
}`}
        filename="app.module.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Injection Scopes</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 font-semibold text-navy">Scope</th>
              <th className="text-left px-4 py-3 font-semibold text-navy">Lifetime</th>
            </tr>
          </thead>
          <tbody className="text-[13px]">
            <tr className="border-b border-gray-100"><td className="px-4 py-2.5 font-mono text-brand">DEFAULT</td><td className="px-4 py-2.5 text-gray-500">Singleton — shared across the application</td></tr>
            <tr className="border-b border-gray-100"><td className="px-4 py-2.5 font-mono text-brand">REQUEST</td><td className="px-4 py-2.5 text-gray-500">New instance per request</td></tr>
            <tr><td className="px-4 py-2.5 font-mono text-brand">TRANSIENT</td><td className="px-4 py-2.5 text-gray-500">New instance per injection</td></tr>
          </tbody>
        </table>
      </div>

      <CodeBlock
        code={`@Injectable({ scope: Scope.REQUEST })
export class RequestScopedService {
  constructor(@Inject(REQUEST) private request: Request) {}
}`}
        filename="request-scoped.service.ts"
        lang="typescript"
      />
    </div>
  );
}
