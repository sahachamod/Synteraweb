import CodeBlock from "@/components/docs/CodeBlock";
import Tabs from "@/components/docs/Tabs";

export default function DebuggingPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Debugging</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Comprehensive guide to debugging your Syntera Frame applications.
      </p>

      {/* Debug Mode */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="debug-mode">Starting in Debug Mode</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Start your application with the built-in Node.js debugger attached:
      </p>
      <Tabs
        tabs={[
          {
            label: "npm",
            content: <CodeBlock code={`$ npm run start:debug\n\n[Syntera] Debug mode active\n[Syntera] Debugger listening on ws://127.0.0.1:9229\n[Syntera] Open chrome://inspect to connect`} />,
          },
          {
            label: "CLI",
            content: <CodeBlock code={`$ syntera start --debug\n\n[Syntera] Starting application in debug mode...\n[Syntera] Debugger attached on port 9229`} />,
          },
          {
            label: "VS Code",
            content: (
              <div>
                <p className="text-[15px] text-gray-500 mb-3">Add this configuration to <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">.vscode/launch.json</code>:</p>
                <CodeBlock
                  code={`{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug Syntera",
      "runtimeArgs": ["--nolazy", "-r", "ts-node/register"],
      "args": ["\${workspaceFolder}/src/main.ts"],
      "autoAttachChildProcesses": true,
      "restart": true,
      "sourceMaps": true,
      "stopOnEntry": false,
      "console": "integratedTerminal"
    }
  ]
}`}
                  filename=".vscode/launch.json"
                  lang="json"
                />
              </div>
            ),
          },
        ]}
      />

      {/* Logging */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="logging">Built-in Logger</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Syntera Frame includes a powerful built-in logger with multiple levels and formatting options.
      </p>
      <CodeBlock
        code={`import { Logger } from '@syntera/common';

const logger = new Logger('UsersService');

// Log levels
logger.log('User created successfully');      // [LOG]
logger.error('Failed to create user', trace); // [ERROR]
logger.warn('Deprecated method called');      // [WARN]
logger.debug('Processing request payload');   // [DEBUG]
logger.verbose('Detailed trace information'); // [VERBOSE]`}
        filename="users.service.ts"
        lang="typescript"
      />

      <h3 className="text-base font-bold text-navy mt-6 mb-3">Custom Logger</h3>
      <CodeBlock
        code={`import { LoggerService, LogLevel } from '@syntera/common';

class CustomLogger implements LoggerService {
  log(message: string, context?: string) {
    // Send to external logging service
    externalLogger.info({ message, context, timestamp: Date.now() });
  }

  error(message: string, trace?: string, context?: string) {
    externalLogger.error({ message, trace, context });
  }

  warn(message: string, context?: string) {
    externalLogger.warn({ message, context });
  }

  debug(message: string, context?: string) {
    externalLogger.debug({ message, context });
  }
}

// Use in bootstrap
const app = await SynteraFactory.create(AppModule, {
  logger: new CustomLogger(),
});`}
        filename="custom-logger.ts"
        lang="typescript"
      />

      {/* Common Errors */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="common-errors">Common Errors & Fixes</h2>

      <div className="space-y-6">
        <div className="border border-gray-200 rounded-lg p-5">
          <h3 className="text-sm font-bold text-red-600 font-mono mb-2">Error: Cannot resolve module</h3>
          <p className="text-[13px] text-gray-500 mb-3">Module is not found in the dependency injection container.</p>
          <CodeBlock
            code={`// ✗ Missing from module imports
@Module({
  controllers: [UsersController],
  providers: [UsersService], // Service not available outside this module
})

// ✓ Export the provider so other modules can use it
@Module({
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],      // Now importable by other modules
})`}
            lang="typescript"
          />
        </div>

        <div className="border border-gray-200 rounded-lg p-5">
          <h3 className="text-sm font-bold text-red-600 font-mono mb-2">Error: Circular dependency detected</h3>
          <p className="text-[13px] text-gray-500 mb-3">Two or more modules or providers depend on each other.</p>
          <CodeBlock
            code={`// ✗ Circular dependency
@Injectable()
class ServiceA {
  constructor(private serviceB: ServiceB) {}
}
@Injectable()
class ServiceB {
  constructor(private serviceA: ServiceA) {}
}

// ✓ Use forwardRef() to resolve circular dependency
@Injectable()
class ServiceA {
  constructor(
    @Inject(forwardRef(() => ServiceB))
    private serviceB: ServiceB,
  ) {}
}`}
            lang="typescript"
          />
        </div>

        <div className="border border-gray-200 rounded-lg p-5">
          <h3 className="text-sm font-bold text-red-600 font-mono mb-2">Error: Cannot find module &apos;./dist/main&apos;</h3>
          <p className="text-[13px] text-gray-500 mb-3">Build output is missing or outdated.</p>
          <CodeBlock
            code={`# Clean build artifacts and rebuild
$ rm -rf dist/
$ syntera build

# If using SWC compiler
$ syntera build --builder swc`}
          />
        </div>

        <div className="border border-gray-200 rounded-lg p-5">
          <h3 className="text-sm font-bold text-red-600 font-mono mb-2">Error: Port 3000 already in use</h3>
          <p className="text-[13px] text-gray-500 mb-3">Another process is using the same port.</p>
          <CodeBlock
            code={`# Find the process using port 3000
$ lsof -i :3000
$ kill -9 <PID>

# Or start on a different port
$ PORT=3001 npm run start:dev

# Or configure in main.ts
await app.listen(process.env.PORT ?? 3001);`}
          />
        </div>

        <div className="border border-gray-200 rounded-lg p-5">
          <h3 className="text-sm font-bold text-red-600 font-mono mb-2">Error: Metadata not found / No metadata</h3>
          <p className="text-[13px] text-gray-500 mb-3">Missing decorator or reflect-metadata import.</p>
          <CodeBlock
            code={`// Ensure main.ts has this import at the very top
import 'reflect-metadata';

// Ensure tsconfig.json has these options
{
  "compilerOptions": {
    "emitDecoratorMetadata": true,
    "experimentalDecorators": true
  }
}`}
            lang="typescript"
          />
        </div>

        <div className="border border-gray-200 rounded-lg p-5">
          <h3 className="text-sm font-bold text-red-600 font-mono mb-2">Error: Maximum call stack size exceeded</h3>
          <p className="text-[13px] text-gray-500 mb-3">Infinite recursion, often from circular serialization.</p>
          <CodeBlock
            code={`// ✗ Circular reference in response
@Get(':id')
async findOne(@Param('id') id: string) {
  return this.usersService.findOne(id); // user.posts[].author → user
}

// ✓ Use class-transformer to control serialization
@Get(':id')
@UseInterceptors(ClassSerializerInterceptor)
async findOne(@Param('id') id: string) {
  return this.usersService.findOne(id);
}

// In entity:
@Exclude()
circularRef: SomeEntity;`}
            lang="typescript"
          />
        </div>
      </div>

      {/* Debug Tools */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="tools">Debug CLI Commands</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 font-semibold text-navy">Command</th>
              <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
            </tr>
          </thead>
          <tbody className="text-[13px]">
            {[
              { cmd: "syntera info", desc: "Show versions of all installed Syntera packages" },
              { cmd: "syntera start --debug", desc: "Start with Node.js debugger on port 9229" },
              { cmd: "syntera start --debug 0.0.0.0", desc: "Debug with remote access (use with caution)" },
              { cmd: "syntera build --preserveWatchOutput", desc: "Keep terminal output during watch rebuilds" },
              { cmd: "syntera lint --fix", desc: "Auto-fix linting issues" },
              { cmd: "syntera test --verbose", desc: "Run tests with detailed output" },
              { cmd: "syntera test --coverage", desc: "Run tests and generate coverage report" },
              { cmd: "syntera test --debug", desc: "Run tests in debug mode" },
            ].map((c) => (
              <tr key={c.cmd} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{c.cmd}</td>
                <td className="px-4 py-2.5 text-gray-500">{c.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Environment Variables */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="env">Environment Variables for Debugging</h2>
      <CodeBlock
        code={`# Enable verbose logging
DEBUG=syntera:* npm run start:dev

# Set log level
LOG_LEVEL=debug npm run start:dev

# Enable detailed error stack traces
NODE_ENV=development npm run start:dev

# Increase heap size for memory debugging
NODE_OPTIONS="--max-old-space-size=4096" npm run start:dev

# Enable source maps for stack traces
NODE_OPTIONS="--enable-source-maps" npm run start:prod`}
        filename=".env.debug"
        lang="bash"
      />

      <div className="mt-12 p-6 bg-gray-50 border border-gray-200 rounded-lg">
        <h3 className="text-base font-bold text-navy mb-2">Still stuck?</h3>
        <ul className="space-y-2 text-sm text-gray-500">
          <li>→ <a href="/docs/testing" className="text-brand font-semibold hover:underline">Testing guide</a> — write tests to isolate issues</li>
          <li>→ <a href="/docs/performance" className="text-brand font-semibold hover:underline">Performance profiling</a> — trace bottlenecks</li>
          <li>→ <a href="https://github.com/sahachamod/Synteraweb" className="text-brand font-semibold hover:underline" target="_blank" rel="noopener noreferrer">GitHub Issues</a> — report bugs</li>
        </ul>
      </div>
    </div>
  );
}
