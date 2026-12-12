import CodeBlock from "@/components/docs/CodeBlock";
import Tabs from "@/components/docs/Tabs";

export default function TestingPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Testing</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Syntera Frame provides testing utilities for unit, integration, and e2e tests.
      </p>

      <Tabs
        tabs={[
          {
            label: "Unit Tests",
            content: (
              <CodeBlock
                code={`import { Test, TestingModule } from '@syntera/testing';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: {
            find: jest.fn().mockResolvedValue([]),
            findOneBy: jest.fn(),
            save: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should return all users', async () => {
    const result = await service.findAll();
    expect(result).toEqual([]);
  });
});`}
                filename="users.service.spec.ts"
                lang="typescript"
              />
            ),
          },
          {
            label: "Integration",
            content: (
              <CodeBlock
                code={`describe('UsersController (integration)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = module.createSynteraApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /users', () => {
    return request(app.getHttpServer())
      .get('/users')
      .expect(200)
      .expect((res) => {
        expect(Array.isArray(res.body)).toBe(true);
      });
  });
});`}
                filename="users.e2e-spec.ts"
                lang="typescript"
              />
            ),
          },
        ]}
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Running Tests</h2>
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
              ["npm run test", "Run unit tests"],
              ["npm run test:watch", "Run in watch mode"],
              ["npm run test:cov", "With coverage report"],
              ["npm run test:debug", "In debug mode"],
              ["npm run test:e2e", "End-to-end tests"],
            ].map(([c, d]) => (
              <tr key={c} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{c}</td>
                <td className="px-4 py-2.5 text-gray-500">{d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
