import CodeBlock from "@/components/docs/CodeBlock";
import Tabs from "@/components/docs/Tabs";

export default function DeploymentPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Deployment</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Deploy Syntera Frame applications to any cloud platform or container environment.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Build for Production</h2>
      <CodeBlock
        code={`$ syntera build
$ node dist/main.js

# Or with environment variables
$ NODE_ENV=production node dist/main.js`}
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Docker</h2>
      <CodeBlock
        code={`FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./

EXPOSE 3000
CMD ["node", "dist/main.js"]`}
        filename="Dockerfile"
        lang="dockerfile"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Platform Deployment</h2>
      <Tabs
        tabs={[
          {
            label: "Railway",
            content: (
              <CodeBlock
                code={`# railway.json
{
  "build": { "builder": "NIXPACKS" },
  "deploy": {
    "startCommand": "node dist/main.js",
    "healthcheckPath": "/health",
    "restartPolicyType": "ON_FAILURE"
  }
}

$ railway login
$ railway up`}
              />
            ),
          },
          {
            label: "Render",
            content: (
              <CodeBlock
                code={`# render.yaml
services:
  - type: web
    name: syntera-api
    runtime: node
    buildCommand: npm install && npm run build
    startCommand: node dist/main.js
    envVars:
      - key: NODE_ENV
        value: production`}
              />
            ),
          },
          {
            label: "AWS ECS",
            content: (
              <CodeBlock
                code={`# Build and push Docker image
$ docker build -t syntera-api .
$ aws ecr get-login-password | docker login --username AWS --password-stdin <account>.dkr.ecr.<region>.amazonaws.com
$ docker tag syntera-api:latest <account>.dkr.ecr.<region>.amazonaws.com/syntera-api
$ docker push <account>.dkr.ecr.<region>.amazonaws.com/syntera-api

# Create ECS service
$ aws ecs create-service \\
  --cluster production \\
  --service-name syntera-api \\
  --task-definition syntera-api:1 \\
  --desired-count 2`}
              />
            ),
          },
          {
            label: "Kubernetes",
            content: (
              <CodeBlock
                code={`apiVersion: apps/v1
kind: Deployment
metadata:
  name: syntera-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: syntera-api
  template:
    spec:
      containers:
        - name: api
          image: syntera-api:latest
          ports:
            - containerPort: 3000
          env:
            - name: NODE_ENV
              value: "production"
          readinessProbe:
            httpGet:
              path: /health
              port: 3000`}
                filename="deployment.yaml"
                lang="yaml"
              />
            ),
          },
        ]}
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Health Checks</h2>
      <CodeBlock
        code={`import { Controller, Get } from '@syntera/common';
import { HealthCheck, HealthCheckService, TypeOrmHealthIndicator } from '@syntera/terminus';

@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private db: TypeOrmHealthIndicator,
  ) {}

  @Get()
  @HealthCheck()
  check() {
    return this.health.check([
      () => this.db.pingCheck('database'),
    ]);
  }
}`}
        filename="health.controller.ts"
        lang="typescript"
      />
    </div>
  );
}
