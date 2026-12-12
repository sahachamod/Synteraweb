import CodeBlock from "@/components/docs/CodeBlock";
import Tabs from "@/components/docs/Tabs";

export default function DeploymentPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Deployment</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Deploy Syntara applications with Docker, systemd, Terraform, Ansible, Kubernetes, or cloud platforms — all from the CLI.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Build for Production</h2>
      <CodeBlock code={`# Build optimized binary\n$ syntara build\n\n# With LTO for maximum optimization\n$ syntara build --lto\n\n# Cross-compile for Linux (useful from macOS)\n$ syntara build --target x86_64-unknown-linux-musl`} />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Deployment Methods</h2>
      <Tabs
        tabs={[
          {
            label: "Docker",
            content: (
              <div>
                <CodeBlock code={`# Generate Docker files\n$ syntara deploy docker\n\n# Build & run\n$ syntara infra docker-build\n$ syntara infra docker-up -d`} />
              </div>
            ),
          },
          {
            label: "Systemd",
            content: (
              <div>
                <CodeBlock code={`# Generate systemd service\n$ syntara deploy systemd --name my-app\n\nCREATE /etc/systemd/system/my-app.service\n\n# Enable and start\n$ sudo systemctl enable my-app\n$ sudo systemctl start my-app\n$ sudo systemctl status my-app`} />
              </div>
            ),
          },
          {
            label: "Terraform",
            content: (
              <div>
                <CodeBlock code={`$ syntara infra tf-init\n$ syntara infra tf-plan\n$ syntara infra tf-apply\n\n# Or deploy to a specific environment\n$ syntara deploy terraform -e production`} />
              </div>
            ),
          },
          {
            label: "Ansible",
            content: (
              <div>
                <CodeBlock code={`# Provision servers\n$ syntara infra ansible-provision\n\n# Deploy application\n$ syntara infra ansible-deploy\n\n# Or deploy to a specific environment\n$ syntara deploy ansible -e staging`} />
              </div>
            ),
          },
        ]}
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Nginx Reverse Proxy</h2>
      <CodeBlock code={`# Generate nginx configuration\n$ syntara deploy nginx --domain api.example.com --ssl\n\nCREATE /etc/nginx/sites-available/api.example.com`} />
      <CodeBlock
        code={`server {\n    listen 443 ssl http2;\n    server_name api.example.com;\n\n    ssl_certificate /etc/letsencrypt/live/api.example.com/fullchain.pem;\n    ssl_certificate_key /etc/letsencrypt/live/api.example.com/privkey.pem;\n\n    location / {\n        proxy_pass http://127.0.0.1:3000;\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n        proxy_set_header X-Forwarded-Proto $scheme;\n    }\n}`}
        filename="nginx.conf"
        lang="nginx"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Environment Configuration</h2>
      <CodeBlock
        code={`# Production .env\nSYNTARA_ENV=production\nRUST_LOG=info\n\nDB_DRIVER=postgres\nDB_HOST=your-db-host.com\nDB_PORT=5432\nDB_NAME=my_app_prod\nDB_USER=app_user\nDB_PASSWORD=strong_password\n\nCRYPTO_MODE=pqc-mlkem1024-mldsa87\nAPP_KEY=base64:...\nJWT_SECRET=...\n\nSERVER_HOST=0.0.0.0\nSERVER_PORT=3000\nSERVER_WORKERS=8`}
        filename=".env.production"
        lang="bash"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Pre-Deployment Checklist</h2>
      <ul className="space-y-3 text-[15px] text-gray-500">
        {[
          "Build with syntara build --lto for optimized binary",
          "Run syntara test to verify all tests pass",
          "Run syntara doctor to check project health",
          "Run syntara crypto audit to verify crypto configuration",
          "Generate all keys with syntara key all",
          "Run syntara db migrate on the production database",
          "Set SYNTARA_ENV=production and RUST_LOG=info",
          "Configure reverse proxy (nginx) with SSL",
          "Set up monitoring and health checks (/health endpoint)",
        ].map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="text-brand font-mono text-sm mt-0.5">{i + 1}.</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
