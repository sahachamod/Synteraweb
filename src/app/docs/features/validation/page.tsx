import CodeBlock from "@/components/docs/CodeBlock";

export default function ValidationPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Docker</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Syntara generates Docker configurations for development and production — multi-stage builds, Docker Compose, and health checks.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Generate Docker Files</h2>
      <CodeBlock code={`$ syntara deploy docker\n\nCREATE Dockerfile\nCREATE docker-compose.yml\nCREATE .dockerignore`} />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Multi-Stage Dockerfile</h2>
      <CodeBlock
        code={`# Build stage\nFROM rust:1.82 AS builder\nWORKDIR /app\nCOPY Cargo.toml Cargo.lock ./\nCOPY src/ ./src/\nRUN cargo build --release\n\n# Runtime stage\nFROM debian:bookworm-slim\nRUN apt-get update && apt-get install -y ca-certificates && rm -rf /var/lib/apt/lists/*\nCOPY --from=builder /app/target/release/my-app /usr/local/bin/\nEXPOSE 3000\nHEALTHCHECK CMD curl -f http://localhost:3000/health || exit 1\nCMD ["my-app"]`}
        filename="Dockerfile"
        lang="dockerfile"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Docker Compose</h2>
      <CodeBlock
        code={`services:\n  app:\n    build: .\n    ports:\n      - "3000:3000"\n    env_file: .env\n    depends_on:\n      db:\n        condition: service_healthy\n      redis:\n        condition: service_healthy\n\n  db:\n    image: postgres:16\n    environment:\n      POSTGRES_DB: my_app\n      POSTGRES_USER: postgres\n      POSTGRES_PASSWORD: secret\n    ports:\n      - "5432:5432"\n    volumes:\n      - pgdata:/var/lib/postgresql/data\n    healthcheck:\n      test: ["CMD-SHELL", "pg_isready -U postgres"]\n      interval: 5s\n      timeout: 5s\n      retries: 5\n\n  redis:\n    image: redis:7-alpine\n    ports:\n      - "6379:6379"\n    healthcheck:\n      test: ["CMD", "redis-cli", "ping"]\n      interval: 5s\n      timeout: 5s\n      retries: 5\n\nvolumes:\n  pgdata:`}
        filename="docker-compose.yml"
        lang="yaml"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Infrastructure CLI Commands</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Command</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { cmd: "syntara infra docker-up", desc: "Start dev containers" },
              { cmd: "syntara infra docker-up -d", desc: "Start in detached mode" },
              { cmd: "syntara infra docker-down", desc: "Stop all containers" },
              { cmd: "syntara infra docker-build", desc: "Build production image" },
              { cmd: "syntara infra docker-logs", desc: "View container logs" },
              { cmd: "syntara infra docker-logs -f", desc: "Follow logs (streaming)" },
              { cmd: "syntara infra status", desc: "Check infrastructure status" },
            ].map((c) => (
              <tr key={c.cmd} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{c.cmd}</td>
                <td className="px-4 py-2.5 text-gray-500">{c.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Dev Workflow</h2>
      <CodeBlock code={`# Start entire stack\n$ syntara infra docker-up -d\n\n# Run migrations inside container\n$ syntara db migrate\n\n# Start dev server (outside container, connects to Dockerized DB)\n$ syntara serve\n\n# View logs when debugging\n$ syntara infra docker-logs -f\n\n# Tear down\n$ syntara infra docker-down`} />
    </div>
  );
}
