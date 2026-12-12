import CodeBlock from "@/components/docs/CodeBlock";
import Tabs from "@/components/docs/Tabs";

export default function InstallationPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Installation</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Get Syntera Frame installed and set up in your development environment.
      </p>

      {/* Prerequisites */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="prerequisites">Prerequisites</h2>
      <div className="bg-brand-light border border-brand/20 rounded-lg p-4 mb-6">
        <p className="text-sm text-gray-700">
          <strong>Node.js 18+</strong> is required. We recommend using the latest LTS version.
          Verify your installation:
        </p>
      </div>
      <CodeBlock code="$ node --version\nv20.11.0\n\n$ npm --version\n10.2.4" />

      {/* Install CLI */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="install-cli">Install the CLI</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        The Syntera CLI is the primary tool for creating, developing, and managing your applications.
        Install it globally using your preferred package manager:
      </p>

      <Tabs
        tabs={[
          {
            label: "npm",
            content: <CodeBlock code="$ npm install -g @syntera/cli" />,
          },
          {
            label: "yarn",
            content: <CodeBlock code="$ yarn global add @syntera/cli" />,
          },
          {
            label: "pnpm",
            content: <CodeBlock code="$ pnpm add -g @syntera/cli" />,
          },
          {
            label: "bun",
            content: <CodeBlock code="$ bun add -g @syntera/cli" />,
          },
        ]}
      />

      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Verify the installation was successful:
      </p>
      <CodeBlock code="$ syntera --version\nSyntera CLI v4.0.0" />

      {/* Create Project */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="create-project">Create a New Project</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Use the <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono text-navy">new</code> command to scaffold a fresh project:
      </p>
      <CodeBlock code={`$ syntera new my-app

? Which package manager would you like to use? npm
? Which language? TypeScript
? Include testing setup? Yes
? Include Docker configuration? No

✔ Project my-app created successfully
✔ Dependencies installed
✔ Git repository initialized

  cd my-app
  npm run start:dev`} />

      {/* Project Structure */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="project-structure">Project Structure</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        A newly created project has the following structure:
      </p>
      <CodeBlock
        code={`my-app/
├── src/
│   ├── app.controller.ts    # Root controller with route handlers
│   ├── app.controller.spec.ts
│   ├── app.module.ts         # Root module of the application
│   ├── app.service.ts        # Root service with business logic
│   └── main.ts               # Entry point - bootstraps the app
├── test/
│   ├── app.e2e-spec.ts
│   └── jest-e2e.json
├── .eslintrc.js
├── .prettierrc
├── syntera-cli.json           # CLI configuration
├── tsconfig.json
├── tsconfig.build.json
└── package.json`}
        filename="Project Structure"
        lang="text"
      />

      {/* Run the App */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="run">Run the Application</h2>
      <Tabs
        tabs={[
          {
            label: "Development",
            content: (
              <div>
                <p className="text-[15px] text-gray-500 leading-relaxed mb-3">
                  Start the development server with hot reload enabled:
                </p>
                <CodeBlock code={`$ cd my-app\n$ npm run start:dev\n\n[Syntera] Starting development server...\n[Syntera] Application running on http://localhost:3000\n[Syntera] Hot reload enabled ✓`} />
              </div>
            ),
          },
          {
            label: "Production",
            content: (
              <div>
                <p className="text-[15px] text-gray-500 leading-relaxed mb-3">
                  Build and run the optimized production build:
                </p>
                <CodeBlock code={`$ npm run build\n$ npm run start:prod\n\n[Syntera] Production server started on http://localhost:3000`} />
              </div>
            ),
          },
          {
            label: "Watch Mode",
            content: (
              <div>
                <p className="text-[15px] text-gray-500 leading-relaxed mb-3">
                  Run with file watching and automatic restart:
                </p>
                <CodeBlock code={`$ npm run start:debug\n\n[Syntera] Debug server running on http://localhost:3000\n[Syntera] Debugger listening on ws://127.0.0.1:9229`} />
              </div>
            ),
          },
        ]}
      />

      {/* Verify */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="verify">Verify Installation</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Open your browser and navigate to{" "}
        <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono text-navy">
          http://localhost:3000
        </code>
        . You should see:
      </p>
      <CodeBlock code={`$ curl http://localhost:3000\nHello World!`} />

      {/* Next Steps */}
      <div className="mt-12 p-6 bg-gray-50 border border-gray-200 rounded-lg">
        <h3 className="text-base font-bold text-navy mb-2">Next Steps</h3>
        <ul className="space-y-2 text-sm text-gray-500">
          <li>→ <a href="/docs/first-project" className="text-brand font-semibold hover:underline">Build your first project</a> — create a full CRUD API</li>
          <li>→ <a href="/docs/cli" className="text-brand font-semibold hover:underline">CLI Reference</a> — explore all available commands</li>
          <li>→ <a href="/docs/modules" className="text-brand font-semibold hover:underline">Core Concepts</a> — understand modules, controllers, and providers</li>
        </ul>
      </div>
    </div>
  );
}
