import CodeBlock from "@/components/docs/CodeBlock";

const commands = [
  { name: "syntara new", desc: "Create a new Syntara project with interactive setup.", usage: "syntara new <name> [options]", options: [{ flag: "--defaults", desc: "Skip prompts, use recommended defaults" }] },
  { name: "syntara generate", desc: "Generate components (alias: g). 23 types available — backend, database, frontend.", usage: "syntara generate <type> <name> [options]", options: [{ flag: "--api", desc: "Generate API-style controller (controller, resource)" }, { flag: "--migration", desc: "Also generate a migration (model)" }, { flag: "--event <name>", desc: "Event to listen for (listener)" }] },
  { name: "syntara serve", desc: "Start development server with hot-reload.", usage: "syntara serve [options]", options: [{ flag: "-p, --port <PORT>", desc: "Port (default: 3000)" }, { flag: "--host <HOST>", desc: "Host (default: 127.0.0.1)" }, { flag: "--reload", desc: "Hot reload (default: true)" }] },
  { name: "syntara build", desc: "Compile optimized production binary.", usage: "syntara build [options]", options: [{ flag: "--target <TRIPLE>", desc: "Cross-compilation target" }, { flag: "--docker", desc: "Also generate Dockerfile" }, { flag: "--lto", desc: "Enable link-time optimization" }] },
  { name: "syntara test", desc: "Run the test suite.", usage: "syntara test [options]", options: [{ flag: "-f, --filter <NAME>", desc: "Filter tests by name" }, { flag: "--coverage", desc: "Generate coverage report" }, { flag: "-w, --watch", desc: "Re-run on file changes" }] },
  { name: "syntara db", desc: "Database management.", usage: "syntara db <subcommand>", options: [{ flag: "migrate [--step N]", desc: "Run pending migrations" }, { flag: "rollback [--steps N]", desc: "Rollback last migration batch" }, { flag: "reset", desc: "Drop all tables and re-migrate" }, { flag: "refresh", desc: "Reset and re-seed" }, { flag: "seed [--class <name>]", desc: "Run database seeders" }, { flag: "status", desc: "Show migration status" }, { flag: "create", desc: "Create the database" }, { flag: "drop [--force]", desc: "Drop the database" }] },
  { name: "syntara routes", desc: "List all registered routes.", usage: "syntara routes [options]", options: [{ flag: "--json", desc: "Output as JSON" }, { flag: "-m, --method <METHOD>", desc: "Filter by HTTP method" }] },
  { name: "syntara crypto", desc: "Cryptography utilities.", usage: "syntara crypto <subcommand>", options: [{ flag: "benchmark", desc: "Benchmark hashing algorithms" }, { flag: "hash <password> [-a algo]", desc: "Hash a password (argon2, bcrypt, scrypt)" }, { flag: "verify <password> <hash>", desc: "Verify password against hash" }, { flag: "pqc-keygen [-a algo] [-o dir]", desc: "Generate post-quantum keypair (kyber, dilithium)" }, { flag: "encrypt <data>", desc: "Encrypt data with app key" }, { flag: "decrypt <data>", desc: "Decrypt data with app key" }, { flag: "audit", desc: "Audit crypto configuration" }] },
  { name: "syntara key", desc: "Application key management.", usage: "syntara key <subcommand>", options: [{ flag: "generate [--show] [--force]", desc: "Generate application key" }, { flag: "rotate", desc: "Rotate the application key" }, { flag: "jwt [--show] [--force]", desc: "Generate JWT secret" }, { flag: "session [--show] [--force]", desc: "Generate session secret" }, { flag: "csrf [--show] [--force]", desc: "Generate CSRF secret" }, { flag: "all [--force]", desc: "Generate all security keys (alias: setup)" }] },
  { name: "syntara info", desc: "Display framework and system information.", usage: "syntara info", options: [] },
  { name: "syntara init", desc: "Initialize Syntara in an existing project — same full interactive menus as syntara new (100+ databases, 18 crypto modes, 15+ CSS frameworks). Auto-generates all security keys in .env.", usage: "syntara init [options]", options: [{ flag: "--defaults", desc: "Skip interactive prompts, use recommended defaults" }] },
  { name: "syntara clean", desc: "Remove build artifacts and caches.", usage: "syntara clean [options]", options: [{ flag: "--all", desc: "Also remove target/ directory" }] },
  { name: "syntara update", desc: "Check for framework updates.", usage: "syntara update [options]", options: [{ flag: "--check", desc: "Only check, don't update" }] },
  { name: "syntara lint", desc: "Lint project code with clippy.", usage: "syntara lint [options]", options: [{ flag: "--fix", desc: "Automatically fix issues" }] },
  { name: "syntara format", desc: "Format code with rustfmt (alias: fmt).", usage: "syntara format [options]", options: [{ flag: "--check", desc: "Check only, don't modify" }] },
  { name: "syntara doctor", desc: "Diagnose common issues.", usage: "syntara doctor", options: [] },
  { name: "syntara env", desc: "Environment variable management.", usage: "syntara env <subcommand>", options: [{ flag: "show", desc: "Show current environment variables" }, { flag: "set <KEY> <VALUE>", desc: "Set an environment variable" }, { flag: "unset <KEY>", desc: "Remove an environment variable" }, { flag: "validate", desc: "Validate the .env file" }, { flag: "setup", desc: "Create .env from .env.example" }] },
  { name: "syntara deploy", desc: "Deployment utilities.", usage: "syntara deploy <subcommand>", options: [{ flag: "docker", desc: "Generate Docker deployment files" }, { flag: "systemd [--name <name>]", desc: "Generate systemd service file" }, { flag: "nginx --domain <d> [--ssl]", desc: "Generate nginx configuration" }, { flag: "terraform [-e <env>]", desc: "Deploy with Terraform" }, { flag: "ansible [-e <env>]", desc: "Deploy with Ansible" }] },
  { name: "syntara plugin", desc: "Manage plugins.", usage: "syntara plugin <subcommand>", options: [{ flag: "list", desc: "List installed plugins" }, { flag: "add <name>", desc: "Install a plugin" }, { flag: "remove <name>", desc: "Remove a plugin" }] },
  { name: "syntara infra", desc: "Infrastructure management.", usage: "syntara infra <subcommand>", options: [{ flag: "status", desc: "Show infrastructure status" }, { flag: "docker-up [-d]", desc: "Start Docker dev environment" }, { flag: "docker-down", desc: "Stop Docker containers" }, { flag: "docker-build", desc: "Build production Docker image" }, { flag: "docker-logs [-f]", desc: "View container logs" }, { flag: "tf-init", desc: "Initialize Terraform" }, { flag: "tf-plan", desc: "Plan Terraform changes" }, { flag: "tf-apply", desc: "Apply Terraform infrastructure" }, { flag: "tf-destroy", desc: "Destroy Terraform infrastructure" }, { flag: "ansible-provision", desc: "Run Ansible provisioning" }, { flag: "ansible-deploy", desc: "Run Ansible deployment" }] },
];

export default function CommandsPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">CLI Commands</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Complete reference for all 23+ Syntara CLI commands with every flag and subcommand.
      </p>

      <h2 className="text-xl font-bold text-navy mt-6 mb-4">Global Options</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-10">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Flag</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { flag: "--version", desc: "Output the current CLI version" },
              { flag: "--help", desc: "Output usage information" },
            ].map((o) => (
              <tr key={o.flag} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{o.flag}</td>
                <td className="px-4 py-2.5 text-gray-500">{o.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {commands.map((cmd) => (
        <div key={cmd.name} className="mb-10" id={cmd.name.replace("syntara ", "")}>
          <h2 className="text-xl font-bold text-navy mb-2">{cmd.name}</h2>
          <p className="text-[15px] text-gray-500 mb-3">{cmd.desc}</p>
          <CodeBlock code={`$ ${cmd.usage}`} />
          {cmd.options.length > 0 && (
            <div className="border border-gray-200 rounded-lg overflow-hidden mt-4">
              <table className="w-full text-sm">
                <thead><tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 font-semibold text-navy">Option / Subcommand</th>
                  <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
                </tr></thead>
                <tbody className="text-[13px]">
                  {cmd.options.map((o) => (
                    <tr key={o.flag} className="border-b border-gray-100 last:border-0">
                      <td className="px-4 py-2.5 font-mono text-brand">{o.flag}</td>
                      <td className="px-4 py-2.5 text-gray-500">{o.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
