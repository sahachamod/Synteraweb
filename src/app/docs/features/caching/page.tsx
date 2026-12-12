import CodeBlock from "@/components/docs/CodeBlock";

export default function CachingPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Caching</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Built-in caching with in-memory, Redis, and custom store support.
      </p>
      <CodeBlock code="$ npm install @syntera/cache cache-manager cache-manager-redis-store" />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Setup</h2>
      <CodeBlock
        code={`import { CacheModule } from '@syntera/cache';

@Module({
  imports: [
    CacheModule.register({
      ttl: 60,         // seconds
      max: 100,        // max items in cache
      isGlobal: true,
    }),
  ],
})`}
        filename="app.module.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Usage</h2>
      <CodeBlock
        code={`import { CACHE_MANAGER, Cache } from '@syntera/cache';

@Injectable()
export class UsersService {
  constructor(@Inject(CACHE_MANAGER) private cache: Cache) {}

  async findOne(id: string): Promise<User> {
    const cached = await this.cache.get<User>(\`user:\${id}\`);
    if (cached) return cached;

    const user = await this.usersRepo.findOneBy({ id });
    await this.cache.set(\`user:\${id}\`, user, 300);
    return user;
  }

  async invalidate(id: string) {
    await this.cache.del(\`user:\${id}\`);
  }
}

// Or use the auto-caching interceptor
@Get(':id')
@UseInterceptors(CacheInterceptor)
@CacheTTL(60)
@CacheKey('user')
findOne(@Param('id') id: string) {
  return this.usersService.findOne(id);
}`}
        filename="users.service.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Redis Store</h2>
      <CodeBlock
        code={`CacheModule.registerAsync({
  useFactory: () => ({
    store: redisStore,
    host: 'localhost',
    port: 6379,
    ttl: 120,
  }),
})`}
        lang="typescript"
      />
    </div>
  );
}
