import CodeBlock from "@/components/docs/CodeBlock";
import Tabs from "@/components/docs/Tabs";

export default function DebuggingPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Debugging</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Diagnose and fix issues in your Syntara applications — from compilation errors to runtime debugging.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="doctor">syntara doctor</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Run the built-in health checker to verify your toolchain and project setup:
      </p>
      <CodeBlock code={`$ syntara doctor\n\n✓ Rust toolchain: rustc 1.82.0\n✓ Cargo: 1.82.0\n✓ SYNTARA_HOME: /home/user/.syntara\n✓ syntara.toml: found\n✓ .env: valid\n✓ Database connection: PostgreSQL on 127.0.0.1:5432\n✓ All checks passed`} />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="logging">Structured Logging (tracing)</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Syntara uses the <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">tracing</code> crate for structured, leveled logging:
      </p>
      <CodeBlock
        code={`use tracing::{info, warn, error, debug, instrument};\n\n#[instrument]\npub async fn create_user(Json(dto): Json<CreateUserDto>) -> impl IntoResponse {\n    info!(email = %dto.email, "Creating user");\n\n    match users_service::create(&dto).await {\n        Ok(user) => {\n            info!(user_id = %user.id, "User created");\n            (StatusCode::CREATED, Json(user)).into_response()\n        }\n        Err(e) => {\n            error!(error = %e, "Failed to create user");\n            StatusCode::INTERNAL_SERVER_ERROR.into_response()\n        }\n    }\n}`}
        filename="src/app/http/controllers/users_controller.rs"
        lang="rust"
      />

      <h3 className="text-base font-bold text-navy mt-6 mb-3">Log Levels</h3>
      <CodeBlock
        code={`# Set log level via environment variable\nRUST_LOG=debug syntara serve\n\n# Filter by module\nRUST_LOG=syntara_core=debug,my_app=trace syntara serve\n\n# JSON output for production\nRUST_LOG=info SYNTARA_LOG_FORMAT=json syntara serve`}
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="common-errors">Common Errors &amp; Fixes</h2>

      <div className="space-y-6">
        <div className="border border-gray-200 rounded-lg p-5">
          <h3 className="text-sm font-bold text-red-600 font-mono mb-2">error[E0277]: the trait bound is not satisfied</h3>
          <p className="text-[13px] text-gray-500 mb-3">Missing trait implementation — common with Axum extractors.</p>
          <CodeBlock
            code={`// ✗ Forgot to derive Deserialize\nstruct CreateTodoDto {\n    title: String,\n}\n\n// ✓ Add the derive macro\n#[derive(Deserialize)]\nstruct CreateTodoDto {\n    title: String,\n}`}
            lang="rust"
          />
        </div>

        <div className="border border-gray-200 rounded-lg p-5">
          <h3 className="text-sm font-bold text-red-600 font-mono mb-2">error: cannot find value &apos;state&apos; / &apos;db&apos; in this scope</h3>
          <p className="text-[13px] text-gray-500 mb-3">Missing Axum State extractor in handler signature.</p>
          <CodeBlock
            code={`// ✗ No state extraction\npub async fn index() -> impl IntoResponse {\n    let todos = state.db.query(...); // error!\n}\n\n// ✓ Extract state from Axum\npub async fn index(\n    State(state): State<AppState>,\n) -> impl IntoResponse {\n    let todos = state.db.query(...).await;\n    Json(todos)\n}`}
            lang="rust"
          />
        </div>

        <div className="border border-gray-200 rounded-lg p-5">
          <h3 className="text-sm font-bold text-red-600 font-mono mb-2">error: future cannot be sent between threads safely</h3>
          <p className="text-[13px] text-gray-500 mb-3">Holding a non-Send type across an .await point.</p>
          <CodeBlock
            code={`// ✗ MutexGuard held across await\nlet data = mutex.lock().unwrap();\ndb.query(&data).await; // error!\n\n// ✓ Drop the guard before await\nlet query = {\n    let data = mutex.lock().unwrap();\n    data.clone()\n};\ndb.query(&query).await;`}
            lang="rust"
          />
        </div>

        <div className="border border-gray-200 rounded-lg p-5">
          <h3 className="text-sm font-bold text-red-600 font-mono mb-2">error: Not a Syntara project</h3>
          <p className="text-[13px] text-gray-500 mb-3">Missing syntara.toml in the current directory.</p>
          <CodeBlock
            code={`# Make sure you're in the project root\n$ ls syntara.toml\n\n# If missing, initialize:\n$ syntara init`}
          />
        </div>

        <div className="border border-gray-200 rounded-lg p-5">
          <h3 className="text-sm font-bold text-red-600 font-mono mb-2">error: address already in use (port 3000)</h3>
          <p className="text-[13px] text-gray-500 mb-3">Another process is using the same port.</p>
          <CodeBlock
            code={`# Find the process\n$ lsof -i :3000\n$ kill -9 <PID>\n\n# Or use a different port\n$ syntara serve --port 3001`}
          />
        </div>

        <div className="border border-gray-200 rounded-lg p-5">
          <h3 className="text-sm font-bold text-red-600 font-mono mb-2">error: database connection refused</h3>
          <p className="text-[13px] text-gray-500 mb-3">Database is not running or .env has wrong credentials.</p>
          <CodeBlock
            code={`# Check .env configuration\n$ syntara env show\n\n# Verify database is running\n$ syntara infra docker-up -d\n\n# Create the database if needed\n$ syntara db create\n\n# Full health check\n$ syntara doctor`}
          />
        </div>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="debug-build">Debug vs Release Builds</h2>
      <Tabs
        tabs={[
          {
            label: "Debug (dev)",
            content: (
              <div>
                <p className="text-[13px] text-gray-500 mb-3">Fast compile, slow runtime, full debug symbols:</p>
                <CodeBlock code={`$ cargo build\n# or\n$ syntara serve  # uses debug build by default`} />
              </div>
            ),
          },
          {
            label: "Release (prod)",
            content: (
              <div>
                <p className="text-[13px] text-gray-500 mb-3">Slow compile, fast runtime, optimized binary:</p>
                <CodeBlock code={`$ syntara build\n# or\n$ syntara build --lto  # with link-time optimization`} />
              </div>
            ),
          },
        ]}
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4" id="tools">Debug CLI Commands</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Command</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { cmd: "syntara doctor", desc: "Full health check on toolchain and project" },
              { cmd: "syntara info", desc: "Show framework, Rust, and project versions" },
              { cmd: "syntara env validate", desc: "Validate .env file for missing/invalid values" },
              { cmd: "syntara routes", desc: "List all registered routes with methods" },
              { cmd: "syntara routes --json", desc: "Routes as JSON output for scripting" },
              { cmd: "syntara crypto audit", desc: "Audit cryptography configuration" },
              { cmd: "syntara db status", desc: "Show migration status" },
              { cmd: "syntara lint", desc: "Run clippy to find common mistakes" },
              { cmd: "RUST_LOG=debug syntara serve", desc: "Serve with debug-level logging" },
              { cmd: "RUST_BACKTRACE=1 syntara serve", desc: "Full backtraces on panic" },
            ].map((c) => (
              <tr key={c.cmd} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{c.cmd}</td>
                <td className="px-4 py-2.5 text-gray-500">{c.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-12 p-6 bg-gray-50 border border-gray-200 rounded-lg">
        <h3 className="text-base font-bold text-navy mb-2">Still stuck?</h3>
        <ul className="space-y-2 text-sm text-gray-500">
          <li>→ <a href="/docs/testing" className="text-brand font-semibold hover:underline">Testing guide</a> — write tests to isolate issues</li>
          <li>→ <a href="/docs/performance" className="text-brand font-semibold hover:underline">Performance profiling</a> — trace bottlenecks</li>
          <li>→ <a href="https://github.com/sahachamod/Syntera" className="text-brand font-semibold hover:underline" target="_blank" rel="noopener noreferrer">GitHub Issues</a> — report bugs</li>
        </ul>
      </div>
    </div>
  );
}
