import CodeBlock from "@/components/docs/CodeBlock";

export default function PerformancePage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Performance</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Optimize your Syntera Frame application for maximum throughput and minimal latency.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Use Fastify Instead of Express</h2>
      <CodeBlock code="$ npm install @syntera/platform-fastify" />
      <CodeBlock
        code={`import { SynteraFactory } from '@syntera/core';
import { FastifyAdapter } from '@syntera/platform-fastify';

const app = await SynteraFactory.create(AppModule, new FastifyAdapter());
await app.listen(3000, '0.0.0.0');`}
        filename="main.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">SWC Compiler</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">20x faster builds with the SWC compiler:</p>
      <CodeBlock code="$ npm install -D @swc/cli @swc/core" />
      <CodeBlock
        code={`// syntera-cli.json
{
  "compilerOptions": {
    "builder": "swc"
  }
}`}
        lang="json"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Lazy Loading Modules</h2>
      <CodeBlock
        code={`import { LazyModuleLoader } from '@syntera/core';

@Injectable()
export class ReportsService {
  constructor(private lazyModuleLoader: LazyModuleLoader) {}

  async generateReport() {
    const { ReportModule } = await import('./report.module');
    const moduleRef = await this.lazyModuleLoader.load(() => ReportModule);
    const reportService = moduleRef.get(ReportGeneratorService);
    return reportService.generate();
  }
}`}
        filename="reports.service.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Compression & Helmet</h2>
      <CodeBlock
        code={`import compression from 'compression';
import helmet from 'helmet';

const app = await SynteraFactory.create(AppModule);
app.use(compression());
app.use(helmet());
app.enableCors();`}
        filename="main.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Performance Checklist</h2>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
        <ul className="space-y-2 text-[14px] text-gray-600">
          {[
            "Use Fastify adapter for 2-3x throughput vs Express",
            "Enable SWC compiler for faster builds",
            "Use lazy loading for rarely-used modules",
            "Enable HTTP compression",
            "Use caching (Redis) for expensive queries",
            "Optimize database queries with indexes and pagination",
            "Use connection pooling for database connections",
            "Profile with --inspect and Chrome DevTools",
            "Set appropriate provider scopes (DEFAULT over REQUEST)",
            "Enable clustering for multi-core utilization",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="text-green-500 mt-0.5">&#10003;</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
