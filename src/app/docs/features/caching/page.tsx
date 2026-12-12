import CodeBlock from "@/components/docs/CodeBlock";

export default function CachingPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Terraform</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Deploy infrastructure as code with Syntara&apos;s built-in Terraform integration — provision cloud resources, manage state, and deploy to AWS, GCP, Azure, and more.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Terraform CLI</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Command</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { cmd: "syntara infra tf-init", desc: "Initialize Terraform workspace" },
              { cmd: "syntara infra tf-plan", desc: "Preview infrastructure changes" },
              { cmd: "syntara infra tf-apply", desc: "Apply infrastructure changes" },
              { cmd: "syntara infra tf-destroy", desc: "Destroy all infrastructure" },
              { cmd: "syntara deploy terraform -e staging", desc: "Deploy to staging environment" },
              { cmd: "syntara deploy terraform -e production", desc: "Deploy to production" },
            ].map((c) => (
              <tr key={c.cmd} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{c.cmd}</td>
                <td className="px-4 py-2.5 text-gray-500">{c.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Example: AWS ECS Deployment</h2>
      <CodeBlock
        code={`# infrastructure/terraform/main.tf\nprovider "aws" {\n  region = var.aws_region\n}\n\nresource "aws_ecs_cluster" "app" {\n  name = "\${var.app_name}-cluster"\n}\n\nresource "aws_ecs_task_definition" "app" {\n  family                   = var.app_name\n  network_mode             = "awsvpc"\n  requires_compatibilities = ["FARGATE"]\n  cpu                      = "256"\n  memory                   = "512"\n\n  container_definitions = jsonencode([{\n    name  = var.app_name\n    image = "\${aws_ecr_repository.app.repository_url}:latest"\n    portMappings = [{\n      containerPort = 3000\n      protocol      = "tcp"\n    }]\n    environment = [\n      { name = "DATABASE_URL", value = var.database_url },\n      { name = "RUST_LOG", value = "info" }\n    ]\n  }])\n}\n\nresource "aws_ecs_service" "app" {\n  name            = var.app_name\n  cluster         = aws_ecs_cluster.app.id\n  task_definition = aws_ecs_task_definition.app.arn\n  desired_count   = var.instance_count\n  launch_type     = "FARGATE"\n\n  network_configuration {\n    subnets         = var.private_subnets\n    security_groups = [aws_security_group.app.id]\n  }\n\n  load_balancer {\n    target_group_arn = aws_lb_target_group.app.arn\n    container_name   = var.app_name\n    container_port   = 3000\n  }\n}`}
        filename="infrastructure/terraform/main.tf"
        lang="hcl"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Ansible Integration</h2>
      <CodeBlock code={`# Ansible provisioning and deployment\n$ syntara infra ansible-provision   # Set up servers\n$ syntara infra ansible-deploy      # Deploy application\n$ syntara deploy ansible -e staging # Deploy to staging`} />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Supported Infrastructure Modes</h2>
      <div className="grid grid-cols-2 gap-4 mt-4">
        {["Docker", "Docker Compose", "Terraform", "Ansible", "Kubernetes", "AWS ECS", "AWS Lambda", "Google Cloud Run", "Azure Container Apps", "DigitalOcean", "Fly.io", "Railway"].map((m) => (
          <div key={m} className="flex items-center gap-2 text-sm text-gray-500">
            <span className="text-green-500">✓</span> {m}
          </div>
        ))}
      </div>
    </div>
  );
}
