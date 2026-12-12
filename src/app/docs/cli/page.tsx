import CodeBlock from "@/components/docs/CodeBlock";
import Tabs from "@/components/docs/Tabs";
import Link from "next/link";

const commands = [
  { cmd: "new <name>", desc: "Create a new Syntara project (interactive setup)", alias: "-" },
  { cmd: "generate <type> <name>", desc: "Generate components (22 types)", alias: "g" },
  { cmd: "serve", desc: "Start development server with hot-reload", alias: "-" },
  { cmd: "build", desc: "Compile optimized production binary", alias: "-" },
  { cmd: "test", desc: "Run test suite", alias: "-" },
  { cmd: "db <action>", desc: "Database management (migrate, seed, rollback, etc.)", alias: "-" },
  { cmd: "routes", desc: "List all registered routes", alias: "-" },
  { cmd: "crypto <action>", desc: "Cryptography utilities (hash, encrypt, keygen, etc.)", alias: "-" },
  { cmd: "key <action>", desc: "Application key management (generate, rotate, JWT, etc.)", alias: "-" },
  { cmd: "info", desc: "Display framework and system information", alias: "-" },
  { cmd: "init", desc: "Initialize Syntara in an existing project", alias: "-" },
  { cmd: "clean", desc: "Remove build artifacts and caches", alias: "-" },
  { cmd: "update", desc: "Check for framework updates", alias: "-" },
  { cmd: "lint", desc: "Lint project code", alias: "-" },
  { cmd: "format", desc: "Format project code (rustfmt)", alias: "fmt" },
  { cmd: "doctor", desc: "Diagnose common issues", alias: "-" },
  { cmd: "env <action>", desc: "Environment variable management", alias: "-" },
  { cmd: "deploy <action>", desc: "Deployment utilities (Docker, systemd, nginx, etc.)", alias: "-" },
  { cmd: "plugin <action>", desc: "Manage plugins", alias: "-" },
  { cmd: "infra <action>", desc: "Infrastructure management (Docker, Terraform, Ansible)", alias: "-" },
];

const generateTypes = [
  { name: "controller", example: "syntara g controller users" },
  { name: "model", example: "syntara g model user --migration" },
  { name: "migration", example: "syntara g migration create_users" },
  { name: "middleware", example: "syntara g middleware logger" },
  { name: "service", example: "syntara g service users" },
  { name: "guard", example: "syntara g guard auth" },
  { name: "module", example: "syntara g module users" },
  { name: "seed", example: "syntara g seed users" },
  { name: "test", example: "syntara g test users" },
  { name: "resource", example: "syntara g resource users --api" },
  { name: "dto", example: "syntara g dto create-user" },
  { name: "validator", example: "syntara g validator email" },
  { name: "event", example: "syntara g event user-created" },
  { name: "listener", example: "syntara g listener send-welcome --event user-created" },
  { name: "job", example: "syntara g job send-email" },
  { name: "mail", example: "syntara g mail welcome" },
  { name: "channel", example: "syntara g channel notifications" },
  { name: "navbar", example: "syntara g navbar" },
  { name: "sidebar", example: "syntara g sidebar" },
  { name: "header", example: "syntara g header" },
  { name: "footer", example: "syntara g footer" },
  { name: "signin", example: "syntara g signin (alias: login)" },
];

export default function CLIPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">CLI Reference</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        The Syntara CLI provides 21 top-level commands for creating, developing, and managing Rust web applications.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="quick-reference">Quick Reference</h2>
      <CodeBlock code="$ syntara --help" />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="commands">All Commands (21)</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 font-semibold text-navy">Command</th>
              <th className="text-left px-4 py-3 font-semibold text-navy">Alias</th>
              <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
            </tr>
          </thead>
          <tbody>
            {commands.map((c) => (
              <tr key={c.cmd} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-[13px] text-brand">syntara {c.cmd}</td>
                <td className="px-4 py-2.5 font-mono text-[13px] text-gray-400">{c.alias}</td>
                <td className="px-4 py-2.5 text-gray-500">{c.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* syntara new */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="new">syntara new</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Create a new project with interactive database, crypto, and infrastructure selection:
      </p>
      <Tabs
        tabs={[
          {
            label: "Interactive",
            content: <CodeBlock code={`$ syntara new my-app\n\n✨ Creating new Syntara project: my-app\n? Select database category: Relational (SQL)\n? Select database: PostgreSQL [Recommended]\n? Select cryptography: POST-QUANTUM > ML-KEM-1024 + ML-DSA-87\n? Select infrastructure: Full Stack\n\n✅ Project my-app created successfully!`} />,
          },
          {
            label: "Defaults",
            content: <CodeBlock code={`$ syntara new my-app --defaults\n\n✅ Created with defaults: PostgreSQL + ML-KEM-1024 + Full Stack`} />,
          },
        ]}
      />

      <h3 className="text-base font-bold text-navy mt-6 mb-3">Options</h3>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Flag</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { flag: "--defaults", desc: "Skip prompts, use recommended defaults (PostgreSQL + ML-KEM-1024 + Full Stack)" },
            ].map((o) => (
              <tr key={o.flag} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{o.flag}</td>
                <td className="px-4 py-2.5 text-gray-500">{o.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* syntara serve */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="serve">syntara serve</h2>
      <CodeBlock code={`$ syntara serve\n\n[Syntara] Server running on http://127.0.0.1:3000\n[Syntara] Hot reload enabled ✓`} />
      <h3 className="text-base font-bold text-navy mt-6 mb-3">Options</h3>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Flag</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Default</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { flag: "-p, --port <PORT>", def: "3000", desc: "Port to listen on" },
              { flag: "--host <HOST>", def: "127.0.0.1", desc: "Host to bind to" },
              { flag: "--reload", def: "true", desc: "Enable hot reload" },
            ].map((o) => (
              <tr key={o.flag} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{o.flag}</td>
                <td className="px-4 py-2.5 text-gray-400">{o.def}</td>
                <td className="px-4 py-2.5 text-gray-500">{o.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* syntara build */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="build">syntara build</h2>
      <Tabs
        tabs={[
          {
            label: "Standard",
            content: <CodeBlock code={`$ syntara build\n\n[Syntara] Compiling release binary...\n[Syntara] Build successful ✓\n[Syntara] Output: ./target/release/my-app`} />,
          },
          {
            label: "With LTO",
            content: <CodeBlock code={`$ syntara build --lto\n\n[Syntara] Compiling with link-time optimization...\n[Syntara] Build successful ✓ (optimized binary)`} />,
          },
          {
            label: "Docker",
            content: <CodeBlock code={`$ syntara build --docker\n\n[Syntara] Building release binary...\n[Syntara] Generating Dockerfile...\n[Syntara] Build successful ✓`} />,
          },
          {
            label: "Cross-compile",
            content: <CodeBlock code={`$ syntara build --target x86_64-unknown-linux-musl\n\n[Syntara] Cross-compiling for x86_64-unknown-linux-musl...\n[Syntara] Build successful ✓`} />,
          },
        ]}
      />

      {/* syntara test */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="test">syntara test</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Flag</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { flag: "-f, --filter <NAME>", desc: "Filter tests by name" },
              { flag: "--coverage", desc: "Generate coverage report" },
              { flag: "-w, --watch", desc: "Watch for changes and re-run" },
            ].map((o) => (
              <tr key={o.flag} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{o.flag}</td>
                <td className="px-4 py-2.5 text-gray-500">{o.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* syntara db */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="db">syntara db</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Subcommand</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { cmd: "migrate", desc: "Run pending migrations (--step N for specific count)" },
              { cmd: "rollback", desc: "Rollback last migration batch (--steps N)" },
              { cmd: "reset", desc: "Drop all tables and re-migrate" },
              { cmd: "refresh", desc: "Reset and re-seed the database" },
              { cmd: "seed", desc: "Run database seeders (--class <name>)" },
              { cmd: "status", desc: "Show migration status" },
              { cmd: "create", desc: "Create the database" },
              { cmd: "drop", desc: "Drop the database (--force to skip confirmation)" },
            ].map((o) => (
              <tr key={o.cmd} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">syntara db {o.cmd}</td>
                <td className="px-4 py-2.5 text-gray-500">{o.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* syntara crypto */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="crypto">syntara crypto</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Subcommand</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { cmd: "benchmark", desc: "Benchmark hashing algorithms" },
              { cmd: "hash <password>", desc: "Hash a password (-a argon2|bcrypt|scrypt)" },
              { cmd: "verify <password> <hash>", desc: "Verify a password against a hash" },
              { cmd: "pqc-keygen", desc: "Generate post-quantum keypair (-a kyber|dilithium, -o <dir>)" },
              { cmd: "encrypt <data>", desc: "Encrypt data with app key" },
              { cmd: "decrypt <data>", desc: "Decrypt data with app key" },
              { cmd: "audit", desc: "Audit project cryptography configuration" },
            ].map((o) => (
              <tr key={o.cmd} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">syntara crypto {o.cmd}</td>
                <td className="px-4 py-2.5 text-gray-500">{o.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* syntara key */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="key">syntara key</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Subcommand</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { cmd: "generate", desc: "Generate a new application key (--show, --force)" },
              { cmd: "rotate", desc: "Rotate the application key" },
              { cmd: "jwt", desc: "Generate a JWT secret key (--show, --force)" },
              { cmd: "session", desc: "Generate a session secret key (--show, --force)" },
              { cmd: "csrf", desc: "Generate a CSRF secret key (--show, --force)" },
              { cmd: "all", desc: "Generate all security keys (alias: setup) (--force)" },
            ].map((o) => (
              <tr key={o.cmd} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">syntara key {o.cmd}</td>
                <td className="px-4 py-2.5 text-gray-500">{o.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* syntara env */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="env">syntara env</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Subcommand</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { cmd: "show", desc: "Show current environment variables" },
              { cmd: "set <KEY> <VALUE>", desc: "Set an environment variable" },
              { cmd: "unset <KEY>", desc: "Remove an environment variable" },
              { cmd: "validate", desc: "Validate the .env file" },
              { cmd: "setup", desc: "Create .env from .env.example" },
            ].map((o) => (
              <tr key={o.cmd} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">syntara env {o.cmd}</td>
                <td className="px-4 py-2.5 text-gray-500">{o.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* syntara deploy */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="deploy">syntara deploy</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Subcommand</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { cmd: "docker", desc: "Generate Docker deployment files" },
              { cmd: "systemd", desc: "Generate systemd service file (--name <name>)" },
              { cmd: "nginx", desc: "Generate nginx config (--domain <domain> --ssl)" },
              { cmd: "terraform", desc: "Deploy with Terraform (-e <environment>)" },
              { cmd: "ansible", desc: "Deploy with Ansible (-e <environment>)" },
            ].map((o) => (
              <tr key={o.cmd} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">syntara deploy {o.cmd}</td>
                <td className="px-4 py-2.5 text-gray-500">{o.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* syntara infra */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="infra">syntara infra</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Subcommand</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { cmd: "status", desc: "Show infrastructure status" },
              { cmd: "docker-up", desc: "Start Docker dev environment (-d for background)" },
              { cmd: "docker-down", desc: "Stop Docker containers" },
              { cmd: "docker-build", desc: "Build production Docker image" },
              { cmd: "docker-logs", desc: "View container logs (-f to follow)" },
              { cmd: "tf-init", desc: "Initialize Terraform" },
              { cmd: "tf-plan", desc: "Plan Terraform changes" },
              { cmd: "tf-apply", desc: "Apply Terraform infrastructure" },
              { cmd: "tf-destroy", desc: "Destroy Terraform infrastructure" },
              { cmd: "ansible-provision", desc: "Run Ansible provisioning playbook" },
              { cmd: "ansible-deploy", desc: "Run Ansible deployment playbook" },
            ].map((o) => (
              <tr key={o.cmd} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">syntara infra {o.cmd}</td>
                <td className="px-4 py-2.5 text-gray-500">{o.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* syntara plugin */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="plugin">syntara plugin</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Subcommand</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { cmd: "list", desc: "List installed plugins" },
              { cmd: "add <name>", desc: "Install a plugin" },
              { cmd: "remove <name>", desc: "Remove a plugin" },
            ].map((o) => (
              <tr key={o.cmd} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">syntara plugin {o.cmd}</td>
                <td className="px-4 py-2.5 text-gray-500">{o.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* syntara info */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="info">syntara info</h2>
      <CodeBlock
        code={`$ syntara info\n\n[System Information]\nOS Version     : Linux 6.x\nRust Version   : 1.82.0\nCargo Version  : 1.82.0\n\n[Syntara CLI]\nCLI Version    : 0.2.0\n\n[Syntara Crates]\nsyntara-core   : 0.1.0\nsyntara-crypto : 0.1.0\nsyntara-orm    : 0.1.0\nsyntara-macros : 0.1.0\n\n[Project]\nDatabase       : PostgreSQL\nCrypto Mode    : ML-KEM-1024 + ML-DSA-87\nInfra Mode     : Full Stack`}
      />

      {/* Utility commands */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="utility">Utility Commands</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Command</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Flags</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { cmd: "syntara init", flags: "--defaults", desc: "Initialize Syntara in existing project" },
              { cmd: "syntara clean", flags: "--all", desc: "Remove build artifacts (--all includes target/)" },
              { cmd: "syntara update", flags: "--check", desc: "Check/apply framework updates" },
              { cmd: "syntara lint", flags: "--fix", desc: "Run clippy linter (--fix to auto-fix)" },
              { cmd: "syntara format", flags: "--check", desc: "Format code with rustfmt (alias: fmt)" },
              { cmd: "syntara doctor", flags: "-", desc: "Run health check on toolchain and project" },
              { cmd: "syntara routes", flags: "--json, -m <METHOD>", desc: "List registered routes" },
            ].map((o) => (
              <tr key={o.cmd} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{o.cmd}</td>
                <td className="px-4 py-2.5 font-mono text-gray-400">{o.flags}</td>
                <td className="px-4 py-2.5 text-gray-500">{o.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Generate */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="generate">syntara generate (22 types)</h2>
      <CodeBlock code="$ syntara generate <type> <name> [options]" />
      <div className="border border-gray-200 rounded-lg overflow-hidden mt-4 mb-6">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Type</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Example</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {generateTypes.map((t) => (
              <tr key={t.name} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{t.name}</td>
                <td className="px-4 py-2.5 font-mono text-gray-500">{t.example}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-12 p-6 bg-gray-50 border border-gray-200 rounded-lg">
        <h3 className="text-base font-bold text-navy mb-2">Related</h3>
        <ul className="space-y-2 text-sm text-gray-500">
          <li>→ <Link href="/docs/cli/commands" className="text-brand font-semibold hover:underline">Full command details with every flag</Link></li>
          <li>→ <Link href="/docs/cli/generators" className="text-brand font-semibold hover:underline">Generator deep dive</Link></li>
          <li>→ <Link href="/docs/cli/config" className="text-brand font-semibold hover:underline">syntara.toml configuration</Link></li>
        </ul>
      </div>
    </div>
  );
}
