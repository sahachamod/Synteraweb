import CodeBlock from "@/components/docs/CodeBlock";
import Tabs from "@/components/docs/Tabs";
import Link from "next/link";

const commands = [
  { cmd: "new <name>", desc: "Create a new Syntera Frame project", alias: "n" },
  { cmd: "generate <schematic>", desc: "Generate a module, controller, service, etc.", alias: "g" },
  { cmd: "build", desc: "Compile the application", alias: "b" },
  { cmd: "start", desc: "Start the application", alias: "s" },
  { cmd: "info", desc: "Display project information and dependencies", alias: "i" },
  { cmd: "add <library>", desc: "Add a Syntera library to the project", alias: "-" },
  { cmd: "update", desc: "Update Syntera packages to latest versions", alias: "u" },
  { cmd: "lint", desc: "Run the linter on the project", alias: "l" },
  { cmd: "test", desc: "Run unit tests", alias: "t" },
  { cmd: "test:e2e", desc: "Run end-to-end tests", alias: "-" },
  { cmd: "test:cov", desc: "Run tests with coverage report", alias: "-" },
];

const generateSchematics = [
  { name: "module", alias: "mo", example: "syntera g mo users" },
  { name: "controller", alias: "co", example: "syntera g co users" },
  { name: "service", alias: "s", example: "syntera g s users" },
  { name: "guard", alias: "gu", example: "syntera g gu auth" },
  { name: "interceptor", alias: "itc", example: "syntera g itc logging" },
  { name: "pipe", alias: "pi", example: "syntera g pi validation" },
  { name: "filter", alias: "f", example: "syntera g f http-exception" },
  { name: "gateway", alias: "ga", example: "syntera g ga events" },
  { name: "middleware", alias: "mi", example: "syntera g mi logger" },
  { name: "decorator", alias: "d", example: "syntera g d roles" },
  { name: "resource", alias: "res", example: "syntera g res users" },
  { name: "library", alias: "lib", example: "syntera g lib shared" },
];

export default function CLIPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">CLI Reference</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        The Syntera CLI is the command-line interface for creating, developing, and maintaining Syntera Frame applications.
      </p>

      {/* Quick Reference */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="quick-reference">Quick Reference</h2>
      <CodeBlock code="$ syntera --help" />

      {/* Commands Table */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="commands">All Commands</h2>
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
                <td className="px-4 py-2.5 font-mono text-[13px] text-brand">{c.cmd}</td>
                <td className="px-4 py-2.5 font-mono text-[13px] text-gray-400">{c.alias}</td>
                <td className="px-4 py-2.5 text-gray-500">{c.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* syntera new */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="new">syntera new</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Scaffold a new project with optional flags:
      </p>
      <Tabs
        tabs={[
          {
            label: "Basic",
            content: <CodeBlock code="$ syntera new my-app" />,
          },
          {
            label: "With Options",
            content: (
              <CodeBlock
                code={`$ syntera new my-app \\
  --package-manager pnpm \\
  --language TypeScript \\
  --strict \\
  --skip-git \\
  --skip-install`}
              />
            ),
          },
          {
            label: "Monorepo",
            content: <CodeBlock code={`$ syntera new my-workspace --monorepo\n$ cd my-workspace\n$ syntera generate app api-gateway\n$ syntera generate app user-service`} />,
          },
        ]}
      />

      <h3 className="text-base font-bold text-navy mt-6 mb-3">Options</h3>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 font-semibold text-navy">Flag</th>
              <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
              <th className="text-left px-4 py-3 font-semibold text-navy">Default</th>
            </tr>
          </thead>
          <tbody className="text-[13px]">
            {[
              { flag: "--directory [dir]", desc: "Specify the destination directory", def: "project name" },
              { flag: "--package-manager [pm]", desc: "npm, yarn, pnpm, or bun", def: "npm" },
              { flag: "--language [lang]", desc: "TypeScript or JavaScript", def: "TypeScript" },
              { flag: "--strict", desc: "Enable strict TypeScript mode", def: "false" },
              { flag: "--skip-git", desc: "Skip git repository initialization", def: "false" },
              { flag: "--skip-install", desc: "Skip package installation", def: "false" },
              { flag: "--monorepo", desc: "Initialize as a monorepo workspace", def: "false" },
              { flag: "--dry-run", desc: "Report what would be created without writing", def: "false" },
            ].map((o) => (
              <tr key={o.flag} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{o.flag}</td>
                <td className="px-4 py-2.5 text-gray-500">{o.desc}</td>
                <td className="px-4 py-2.5 text-gray-400">{o.def}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* syntera generate */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="generate">syntera generate</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Generate application building blocks. This is the most commonly used command during development.
      </p>
      <CodeBlock code="$ syntera generate <schematic> <name> [options]" />

      <h3 className="text-base font-bold text-navy mt-6 mb-3">Available Schematics</h3>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 font-semibold text-navy">Schematic</th>
              <th className="text-left px-4 py-3 font-semibold text-navy">Alias</th>
              <th className="text-left px-4 py-3 font-semibold text-navy">Example</th>
            </tr>
          </thead>
          <tbody className="text-[13px]">
            {generateSchematics.map((s) => (
              <tr key={s.name} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{s.name}</td>
                <td className="px-4 py-2.5 font-mono text-gray-400">{s.alias}</td>
                <td className="px-4 py-2.5 font-mono text-gray-500">{s.example}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="text-base font-bold text-navy mt-6 mb-3">Generate Options</h3>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 font-semibold text-navy">Flag</th>
              <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
            </tr>
          </thead>
          <tbody className="text-[13px]">
            {[
              { flag: "--flat", desc: "Do not generate a sub-folder for the element" },
              { flag: "--no-spec", desc: "Skip generating a spec (test) file" },
              { flag: "--no-flat", desc: "Enforce creating a sub-folder" },
              { flag: "--dry-run", desc: "Show what files would be generated" },
              { flag: "--project [name]", desc: "Target project in a monorepo" },
              { flag: "--collection [name]", desc: "Use a custom schematics collection" },
            ].map((o) => (
              <tr key={o.flag} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{o.flag}</td>
                <td className="px-4 py-2.5 text-gray-500">{o.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* syntera build */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="build">syntera build</h2>
      <Tabs
        tabs={[
          {
            label: "Standard",
            content: <CodeBlock code={`$ syntera build\n\n[Syntera] Compiling TypeScript...\n[Syntera] Build successful ✓\n[Syntera] Output: ./dist`} />,
          },
          {
            label: "Watch",
            content: <CodeBlock code={`$ syntera build --watch\n\n[Syntera] Watching for file changes...\n[Syntera] Build successful ✓`} />,
          },
          {
            label: "Webpack",
            content: <CodeBlock code={`$ syntera build --webpack\n\n[Syntera] Building with webpack...\n[Syntera] Bundle: ./dist/main.js (142kb)`} />,
          },
        ]}
      />

      {/* syntera start */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="start">syntera start</h2>
      <Tabs
        tabs={[
          {
            label: "Dev",
            content: <CodeBlock code={`$ syntera start --watch\n\n[Syntera] Starting in development mode...\n[Syntera] Hot reload: enabled\n[Syntera] http://localhost:3000 ✓`} />,
          },
          {
            label: "Debug",
            content: <CodeBlock code={`$ syntera start --debug\n\n[Syntera] Debug mode enabled\n[Syntera] Debugger: ws://127.0.0.1:9229\n[Syntera] http://localhost:3000 ✓`} />,
          },
          {
            label: "Production",
            content: <CodeBlock code={`$ syntera start --prod\n\n[Syntera] Running production build...\n[Syntera] http://localhost:3000 ✓`} />,
          },
        ]}
      />

      {/* syntera info */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="info">syntera info</h2>
      <CodeBlock
        code={`$ syntera info

 _____             _
|   __|_ _ ___ ___| |_ ___ ___ ___
|__   | | |   |  _|   | -_|  _| .'|
|_____|_  |_|_|_| |_|_|___|_| |__,|
      |___|

[System Information]
OS Version     : Linux 6.x
NodeJS Version : v20.11.0
npm Version    : 10.2.4

[Syntera CLI]
CLI Version    : 4.0.0

[Syntera Platform]
core           : 4.0.0
common         : 4.0.0
config         : 4.0.0
microservices  : 4.0.0
websockets     : 4.0.0
testing        : 4.0.0`}
      />

      {/* syntera add */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="add">syntera add</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Add an official Syntera library with automatic configuration:
      </p>
      <CodeBlock
        code={`$ syntera add @syntera/graphql

✔ Package installed
✔ Import added to AppModule
✔ Configuration generated

# Available libraries:
# @syntera/graphql       - GraphQL support
# @syntera/typeorm       - TypeORM database integration
# @syntera/mongoose      - Mongoose MongoDB integration
# @syntera/swagger       - OpenAPI/Swagger documentation
# @syntera/passport      - Authentication strategies
# @syntera/jwt           - JWT token utilities
# @syntera/config        - Configuration management
# @syntera/cache         - Caching layer
# @syntera/bull          - Queue management
# @syntera/event-emitter - Event-driven architecture
# @syntera/schedule      - Task scheduling (cron)
# @syntera/throttler     - Rate limiting`}
      />

      <div className="mt-12 p-6 bg-gray-50 border border-gray-200 rounded-lg">
        <h3 className="text-base font-bold text-navy mb-2">Related</h3>
        <ul className="space-y-2 text-sm text-gray-500">
          <li>→ <Link href="/docs/cli/commands" className="text-brand font-semibold hover:underline">Full command details</Link></li>
          <li>→ <Link href="/docs/cli/generators" className="text-brand font-semibold hover:underline">Generator deep dive</Link></li>
          <li>→ <Link href="/docs/cli/config" className="text-brand font-semibold hover:underline">CLI configuration file</Link></li>
        </ul>
      </div>
    </div>
  );
}
