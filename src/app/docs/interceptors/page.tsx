import CodeBlock from "@/components/docs/CodeBlock";

export default function InterceptorsPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Interceptors</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Interceptors transform data before it enters and after it leaves route handlers — logging, caching, response mapping, and error handling.
      </p>
      <CodeBlock
        code={`import { Injectable, SynteraInterceptor, ExecutionContext, CallHandler } from '@syntera/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements SynteraInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const now = Date.now();
    const req = context.switchToHttp().getRequest();

    return next.handle().pipe(
      tap(() => console.log(\`\${req.method} \${req.url} — \${Date.now() - now}ms\`)),
    );
  }
}`}
        filename="logging.interceptor.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Response Transformation</h2>
      <CodeBlock
        code={`@Injectable()
export class TransformInterceptor<T> implements SynteraInterceptor<T, Response<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
    return next.handle().pipe(
      map(data => ({
        data,
        statusCode: context.switchToHttp().getResponse().statusCode,
        timestamp: new Date().toISOString(),
      })),
    );
  }
}

// Response shape:
// { data: { ... }, statusCode: 200, timestamp: "2024-01-15T..." }`}
        filename="transform.interceptor.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Cache Interceptor</h2>
      <CodeBlock
        code={`@Injectable()
export class CacheInterceptor implements SynteraInterceptor {
  constructor(private cacheService: CacheService) {}

  async intercept(context: ExecutionContext, next: CallHandler) {
    const key = context.switchToHttp().getRequest().url;
    const cached = await this.cacheService.get(key);
    if (cached) return of(cached);

    return next.handle().pipe(
      tap(data => this.cacheService.set(key, data, 60)),
    );
  }
}`}
        filename="cache.interceptor.ts"
        lang="typescript"
      />
    </div>
  );
}
