import CodeBlock from "@/components/docs/CodeBlock";

const commands = [
  {
    name: "syntera new",
    desc: "Scaffold a new Syntera application or workspace.",
    usage: "syntera new <name> [options]",
    options: [
      { flag: "--directory", desc: "Specify project directory" },
      { flag: "--dry-run", desc: "Report actions without writing" },
      { flag: "--skip-git", desc: "Skip git init" },
      { flag: "--skip-install", desc: "Skip npm install" },
      { flag: "--package-manager", desc: "npm | yarn | pnpm | bun" },
      { flag: "--language", desc: "TypeScript | JavaScript" },
      { flag: "--strict", desc: "Enable strict TS mode" },
      { flag: "--monorepo", desc: "Create a monorepo workspace" },
      { flag: "--collection", desc: "Use custom schematics" },
    ],
  },
  {
    name: "syntera generate",
    desc: "Generate Syntera building blocks (modules, controllers, services, etc.)",
    usage: "syntera generate <schematic> <name> [options]",
    options: [
      { flag: "--dry-run", desc: "Preview generated files" },
      { flag: "--flat", desc: "No sub-folder" },
      { flag: "--no-spec", desc: "Skip test file" },
      { flag: "--project", desc: "Target project (monorepo)" },
      { flag: "--collection", desc: "Custom schematics collection" },
    ],
  },
  {
    name: "syntera build",
    desc: "Compile the application into the dist/ folder.",
    usage: "syntera build [options]",
    options: [
      { flag: "--watch", desc: "Rebuild on file change" },
      { flag: "--webpack", desc: "Use webpack for bundling" },
      { flag: "--builder swc", desc: "Use SWC for faster builds" },
      { flag: "--path", desc: "Path to tsconfig" },
      { flag: "--config", desc: "Path to syntera-cli.json" },
      { flag: "--preserveWatchOutput", desc: "Keep terminal output during watch" },
    ],
  },
  {
    name: "syntera start",
    desc: "Start the application.",
    usage: "syntera start [options]",
    options: [
      { flag: "--watch", desc: "Hot-reload on file change" },
      { flag: "--debug [hostport]", desc: "Start debugger (default: 127.0.0.1:9229)" },
      { flag: "--prod", desc: "Run production build" },
      { flag: "--exec", desc: "Specify binary to run (default: node)" },
      { flag: "--preserveWatchOutput", desc: "Keep terminal clean" },
    ],
  },
  {
    name: "syntera add",
    desc: "Install a Syntera library and configure the project.",
    usage: "syntera add <library>",
    options: [
      { flag: "--dry-run", desc: "Preview changes" },
      { flag: "--skip-install", desc: "Only update config, skip npm install" },
      { flag: "--project", desc: "Target project (monorepo)" },
    ],
  },
  {
    name: "syntera update",
    desc: "Update Syntera packages to their latest compatible versions.",
    usage: "syntera update [options]",
    options: [
      { flag: "--force", desc: "Skip version compatibility checks" },
      { flag: "--tag", desc: "Update to a specific dist-tag (latest | next)" },
    ],
  },
  {
    name: "syntera info",
    desc: "Display system and Syntera package information.",
    usage: "syntera info",
    options: [],
  },
  {
    name: "syntera lint",
    desc: "Run the ESLint linter.",
    usage: "syntera lint [options]",
    options: [
      { flag: "--fix", desc: "Auto-fix problems" },
    ],
  },
  {
    name: "syntera test",
    desc: "Run unit tests with Jest.",
    usage: "syntera test [options]",
    options: [
      { flag: "--watch", desc: "Re-run on file change" },
      { flag: "--coverage", desc: "Generate coverage report" },
      { flag: "--verbose", desc: "Detailed output" },
      { flag: "--debug", desc: "Run with debugger" },
      { flag: "--config", desc: "Path to jest config" },
      { flag: "--passWithNoTests", desc: "Exit 0 when no tests found" },
    ],
  },
  {
    name: "syntera test:e2e",
    desc: "Run end-to-end tests.",
    usage: "syntera test:e2e [options]",
    options: [
      { flag: "--config", desc: "Path to jest-e2e config" },
      { flag: "--verbose", desc: "Detailed output" },
    ],
  },
];

export default function CommandsPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">CLI Commands</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Complete reference for every Syntera CLI command and its options.
      </p>

      {/* Global Options */}
      <h2 className="text-xl font-bold text-navy mt-6 mb-4">Global Options</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-10">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 font-semibold text-navy">Flag</th>
              <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
            </tr>
          </thead>
          <tbody className="text-[13px]">
            {[
              { flag: "--version", desc: "Output the current version" },
              { flag: "--help", desc: "Output usage information" },
              { flag: "--verbose", desc: "Enable verbose output" },
              { flag: "--no-color", desc: "Disable color output" },
            ].map((o) => (
              <tr key={o.flag} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{o.flag}</td>
                <td className="px-4 py-2.5 text-gray-500">{o.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Each command */}
      {commands.map((cmd) => (
        <div key={cmd.name} className="mb-10" id={cmd.name.replace("syntera ", "")}>
          <h2 className="text-xl font-bold text-navy mb-2">{cmd.name}</h2>
          <p className="text-[15px] text-gray-500 mb-3">{cmd.desc}</p>
          <CodeBlock code={`$ ${cmd.usage}`} />
          {cmd.options.length > 0 && (
            <div className="border border-gray-200 rounded-lg overflow-hidden mt-4">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="text-left px-4 py-3 font-semibold text-navy">Option</th>
                    <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
                  </tr>
                </thead>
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
