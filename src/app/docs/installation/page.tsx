import CodeBlock from "@/components/docs/CodeBlock";
import Tabs from "@/components/docs/Tabs";

export default function InstallationPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Installation</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Install the Syntara CLI and set up your development environment.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="prerequisites">Prerequisites</h2>
      <div className="bg-brand-light border border-brand/20 rounded-lg p-4 mb-6">
        <p className="text-sm text-gray-700">
          <strong>Rust toolchain</strong> is required. The installer handles this automatically, or install it manually
          via <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">rustup</code>.
        </p>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="install-cli">Install the CLI</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Choose your platform. The one-line installer detects your OS, installs build tools + Rust + Syntara CLI automatically.
      </p>

      <Tabs
        tabs={[
          {
            label: "Linux / macOS",
            content: (
              <div>
                <CodeBlock code="$ curl -sSf https://raw.githubusercontent.com/sahachamod/Syntera/main/install.sh | sh" />
                <p className="text-[13px] text-gray-400 mt-2">
                  Auto-detects distro (Ubuntu/Debian, Fedora/RHEL, Arch, openSUSE, Alpine) and installs the right packages.
                </p>
              </div>
            ),
          },
          {
            label: "Windows",
            content: (
              <div>
                <p className="text-[13px] text-gray-500 mb-3">Run in PowerShell as Administrator:</p>
                <CodeBlock code="irm https://raw.githubusercontent.com/sahachamod/Syntera/main/install.ps1 | iex" />
                <p className="text-[13px] text-gray-400 mt-2">
                  Handles Visual Studio Build Tools + Rust + environment variables automatically.
                </p>
              </div>
            ),
          },
          {
            label: "Cargo",
            content: (
              <div>
                <p className="text-[13px] text-gray-500 mb-3">If you already have Rust installed:</p>
                <CodeBlock code="$ cargo install --git https://github.com/sahachamod/Syntera.git syntara-cli" />
              </div>
            ),
          },
          {
            label: "Binary",
            content: (
              <div>
                <p className="text-[13px] text-gray-500 mb-3">
                  Download pre-built binaries from the{" "}
                  <a href="https://github.com/sahachamod/Syntera/releases" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">Releases page</a>:
                </p>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead><tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left px-4 py-2 font-semibold text-navy">Platform</th>
                      <th className="text-left px-4 py-2 font-semibold text-navy">Binary</th>
                    </tr></thead>
                    <tbody className="text-[13px]">
                      {[
                        ["Linux x86_64", "syntara-x86_64-unknown-linux-gnu.tar.gz"],
                        ["Linux x86_64 (static)", "syntara-x86_64-unknown-linux-musl.tar.gz"],
                        ["Linux ARM64", "syntara-aarch64-unknown-linux-gnu.tar.gz"],
                        ["macOS Intel", "syntara-x86_64-apple-darwin.tar.gz"],
                        ["macOS Apple Silicon", "syntara-aarch64-apple-darwin.tar.gz"],
                        ["Windows x86_64", "syntara-x86_64-pc-windows-msvc.zip"],
                      ].map(([p, b]) => (
                        <tr key={p} className="border-b border-gray-100 last:border-0">
                          <td className="px-4 py-2 text-gray-600">{p}</td>
                          <td className="px-4 py-2 font-mono text-brand">{b}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ),
          },
        ]}
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="installer-steps">What the Installer Does</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Step</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Action</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              ["1/7", "System Dependencies — gcc/make (Linux), Xcode + Homebrew (macOS), VS Build Tools (Windows)"],
              ["2/7", "Rust Toolchain — installs rustc + cargo via rustup"],
              ["3/7", "Syntara CLI — pre-built binary or compiled from source"],
              ["4/7", "Environment Variables — auto-sets PATH, SYNTARA_HOME, SYNTARA_ENV, SYNTARA_CRYPTO_MODE, SYNTARA_DEFAULT_DB"],
              ["5/7", "Global Configuration — auto-generates ~/.syntara/config.toml, default.env, keys.toml (chmod 600)"],
              ["6/7", "Activate Environment — sources everything, no restart needed"],
              ["7/7", "Verification — 8-point check: rustc, cargo, CLI, config, env, keys, SYNTARA_HOME, SYNTARA_ENV"],
            ].map(([s, a]) => (
              <tr key={s} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{s}</td>
                <td className="px-4 py-2.5 text-gray-500">{a}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="security-keys">Auto-Generated Security Keys</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        The installer generates <strong>4 cryptographic security keys</strong> automatically:
      </p>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Key</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Purpose</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              ["APP_KEY", "Application encryption key"],
              ["JWT_SECRET", "JWT token signing"],
              ["SESSION_SECRET", "Session encryption"],
              ["CSRF_SECRET", "CSRF token generation"],
            ].map(([k, p]) => (
              <tr key={k} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{k}</td>
                <td className="px-4 py-2.5 text-gray-500">{p}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="platform-support">Platform Support</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Platform</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Package Manager</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Architecture</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              ["Ubuntu / Debian", "apt", "x86_64, aarch64"],
              ["Fedora / RHEL", "dnf", "x86_64, aarch64"],
              ["Arch Linux", "pacman", "x86_64, aarch64"],
              ["CentOS / RHEL", "yum", "x86_64, aarch64"],
              ["openSUSE", "zypper", "x86_64, aarch64"],
              ["Alpine Linux", "apk", "x86_64, aarch64"],
              ["macOS", "Homebrew", "Intel (x86_64), Apple Silicon (arm64)"],
              ["Windows", "PowerShell", "x86_64"],
            ].map(([p, m, a]) => (
              <tr key={p} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-semibold text-navy">{p}</td>
                <td className="px-4 py-2.5 text-gray-500">{m}</td>
                <td className="px-4 py-2.5 text-gray-400 font-mono text-xs">{a}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="verify">Verify Installation</h2>
      <CodeBlock code={`$ syntara --version\nSyntara CLI v0.2.0\n\n$ syntara doctor\n✓ Rust toolchain: rustc 1.82.0\n✓ Cargo: 1.82.0\n✓ SYNTARA_HOME: /home/user/.syntara\n✓ All checks passed`} />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="create-project">Create a New Project</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Use the <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono text-navy">new</code> command to scaffold a project. It runs an interactive wizard with 4 steps — database, crypto, infrastructure, and CSS framework:
      </p>
      <Tabs
        tabs={[
          {
            label: "Interactive",
            content: <CodeBlock code={`$ syntara new my-app\n\n✨ Creating new Syntara project: my-app\n\n? Select database category: Relational (SQL)\n? Select database: PostgreSQL [Recommended]\n? Select cryptography category: POST-QUANTUM\n? Select POST-QUANTUM algorithm: ML-KEM-1024 + ML-DSA-87 [Recommended]\n? Select infrastructure category: Full Automation\n? Select Full Automation mode: Full Stack (Docker + Terraform + Ansible)\n? Select styling category: Utility-First\n? Select Utility-First framework: Tailwind CSS [Recommended]\n\n████████████████████████████████████████ 100%\n\n✅ Project my-app created successfully!\n\n  Database:       postgres (postgres)\n  Crypto:         pqc-mlkem1024-mldsa87\n  Infrastructure: fullstack\n  CSS Framework:  tailwind`} />,
          },
          {
            label: "Defaults",
            content: <CodeBlock code={`$ syntara new my-app --defaults\n\n✅ Project my-app created with recommended defaults:\n   Database:       PostgreSQL (postgres)\n   Crypto:         pqc-mlkem1024-mldsa87\n   Infrastructure: fullstack\n   CSS Framework:  tailwind`} />,
          },
        ]}
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="project-structure">Project Structure</h2>
      <CodeBlock
        code={`my-app/
├── Cargo.toml                        # Dependencies & build config
├── syntara.toml                      # Framework configuration
├── .env                              # Environment variables
├── src/
│   ├── main.rs                       # Entry point
│   ├── lib.rs                        # Library root
│   ├── app/
│   │   ├── http/
│   │   │   ├── controllers/          # Request handlers
│   │   │   ├── middleware/           # HTTP middleware
│   │   │   └── requests/            # Form validation DTOs
│   │   ├── models/                   # Eloquent-style models
│   │   ├── services/                 # Business logic layer
│   │   ├── events/                   # Domain events
│   │   ├── listeners/                # Event listeners
│   │   ├── jobs/                     # Background jobs
│   │   ├── mail/                     # Mailable classes
│   │   ├── guards/                   # Auth guards
│   │   └── policies/                 # Authorization policies
│   ├── config/                       # app.rs, database.rs, crypto.rs, auth.rs
│   ├── routes/                       # web.rs, api.rs
│   └── bootstrap/                    # app.rs — application bootstrapping
├── database/                         # Migrations, seeders, factories
├── tests/                            # Unit, integration, e2e tests
├── frontend/                         # SPA frontend (Vite)
├── docker/                           # Docker configs (if selected)
├── infra/                            # Terraform + Ansible (if selected)
└── k8s/                              # Kubernetes manifests (if selected)`}
        filename="Project Structure"
        lang="text"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="run">Run the Application</h2>
      <CodeBlock code={`$ cd my-app\n$ syntara serve\n\n[Syntara] Starting development server...\n[Syntara] Post-quantum crypto: ML-KEM-1024 + ML-DSA-87\n[Syntara] Environment: development\n[Syntara] Server running on http://127.0.0.1:3000\n[Syntara] Hot reload enabled ✓`} />

      <p className="text-[15px] text-gray-500 leading-relaxed my-4">
        Open your browser to{" "}
        <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono text-navy">http://127.0.0.1:3000</code>:
      </p>
      <CodeBlock code={`$ curl http://127.0.0.1:3000\n{"status":"ok","framework":"Syntara","crypto":"ML-KEM-1024 + ML-DSA-87"}`} />

      <div className="mt-12 p-6 bg-gray-50 border border-gray-200 rounded-lg">
        <h3 className="text-base font-bold text-navy mb-2">Next Steps</h3>
        <ul className="space-y-2 text-sm text-gray-500">
          <li>→ <a href="/docs/first-project" className="text-brand font-semibold hover:underline">Build your first project</a> — create a full CRUD API in Rust</li>
          <li>→ <a href="/docs/cli" className="text-brand font-semibold hover:underline">CLI Reference</a> — explore all 23+ commands</li>
          <li>→ <a href="/docs/modules" className="text-brand font-semibold hover:underline">Core Concepts</a> — routing, controllers, models, services</li>
        </ul>
      </div>
    </div>
  );
}
