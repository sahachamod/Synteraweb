import CodeBlock from "@/components/docs/CodeBlock";

export default function ModulesPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Modules</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Modules are the fundamental organizational unit in Syntera Frame. Every application has at least one module — the root module.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Basic Module</h2>
      <CodeBlock
        code={`import { Module } from '@syntera/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}`}
        filename="users.module.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Module Properties</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 font-semibold text-navy">Property</th>
              <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
            </tr>
          </thead>
          <tbody className="text-[13px]">
            <tr className="border-b border-gray-100"><td className="px-4 py-2.5 font-mono text-brand">imports</td><td className="px-4 py-2.5 text-gray-500">Modules whose exported providers are available here</td></tr>
            <tr className="border-b border-gray-100"><td className="px-4 py-2.5 font-mono text-brand">controllers</td><td className="px-4 py-2.5 text-gray-500">Controllers to instantiate in this module</td></tr>
            <tr className="border-b border-gray-100"><td className="px-4 py-2.5 font-mono text-brand">providers</td><td className="px-4 py-2.5 text-gray-500">Services/providers available within this module</td></tr>
            <tr><td className="px-4 py-2.5 font-mono text-brand">exports</td><td className="px-4 py-2.5 text-gray-500">Providers available to modules that import this one</td></tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Dynamic Modules</h2>
      <CodeBlock
        code={`import { Module, DynamicModule } from '@syntera/common';

@Module({})
export class DatabaseModule {
  static forRoot(options: DatabaseOptions): DynamicModule {
    return {
      module: DatabaseModule,
      global: true,
      providers: [
        {
          provide: 'DATABASE_OPTIONS',
          useValue: options,
        },
        DatabaseService,
      ],
      exports: [DatabaseService],
    };
  }
}

// Usage in AppModule
@Module({
  imports: [
    DatabaseModule.forRoot({
      host: 'localhost',
      port: 5432,
      database: 'mydb',
    }),
  ],
})
export class AppModule {}`}
        filename="database.module.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Global Modules</h2>
      <CodeBlock
        code={`@Global()
@Module({
  providers: [ConfigService],
  exports: [ConfigService],
})
export class ConfigModule {}`}
        filename="config.module.ts"
        lang="typescript"
      />
      <p className="text-[15px] text-gray-500 mt-3">
        Global modules are available everywhere without importing — use sparingly.
      </p>
    </div>
  );
}
