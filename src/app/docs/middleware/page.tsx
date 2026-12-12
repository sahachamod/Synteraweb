import CodeBlock from "@/components/docs/CodeBlock";

export default function MiddlewarePage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Middleware</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Middleware runs before route handlers and can transform requests, add logging, authentication, and more.
      </p>
      <CodeBlock
        code={`import { Injectable, SynteraMiddleware } from '@syntera/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements SynteraMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const start = Date.now();
    res.on('finish', () => {
      console.log(\`\${req.method} \${req.originalUrl} \${res.statusCode} \${Date.now() - start}ms\`);
    });
    next();
  }
}`}
        filename="logger.middleware.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Applying Middleware</h2>
      <CodeBlock
        code={`import { Module, MiddlewareConsumer, SynteraModule } from '@syntera/common';

@Module({ ... })
export class AppModule implements SynteraModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware, CorsMiddleware)
      .exclude({ path: 'health', method: RequestMethod.GET })
      .forRoutes('*');
  }
}`}
        filename="app.module.ts"
        lang="typescript"
      />
    </div>
  );
}
