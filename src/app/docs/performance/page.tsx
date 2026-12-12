import CodeBlock from "@/components/docs/CodeBlock";

export default function PerformancePage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Performance</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Syntara is built on Rust and Axum — zero-cost abstractions, no garbage collector, and async I/O. Here&apos;s how to get the most out of it.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Why Rust is Fast</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Feature</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Benefit</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { f: "No garbage collector", b: "Predictable latency, no GC pauses" },
              { f: "Zero-cost abstractions", b: "High-level code compiles to optimal machine code" },
              { f: "Tokio async runtime", b: "Handle 100K+ concurrent connections" },
              { f: "Compile-time checks", b: "No null pointer exceptions, no data races" },
              { f: "Small binary size", b: "~5MB release binaries, fast container startup" },
              { f: "Memory safety", b: "No buffer overflows, no use-after-free" },
            ].map((r) => (
              <tr key={r.f} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-semibold text-navy">{r.f}</td>
                <td className="px-4 py-2.5 text-gray-500">{r.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Release Builds</h2>
      <CodeBlock code={`# Standard release build\n$ syntara build\n\n# With link-time optimization (slower compile, faster binary)\n$ syntara build --lto\n\n# Cross-compile for Linux (from macOS)\n$ syntara build --target x86_64-unknown-linux-musl`} />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Connection Pooling</h2>
      <CodeBlock
        code={`# syntara.toml\n[database]\ntype = "postgres"\npool_size = 20          # Max connections\nmin_connections = 5     # Keep alive\nidle_timeout = "300s"   # Drop idle connections\nmax_lifetime = "1800s"  # Recycle connections`}
        filename="syntara.toml"
        lang="toml"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Response Compression</h2>
      <CodeBlock
        code={`use tower_http::compression::CompressionLayer;\n\nlet app = Router::new()\n    .route("/api/data", get(data_controller::index))\n    .layer(CompressionLayer::new());  // Automatic gzip/brotli`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Profiling</h2>
      <CodeBlock
        code={`# CPU profiling with flamegraph\n$ cargo install flamegraph\n$ flamegraph -- ./target/release/my-app\n\n# Memory profiling\n$ cargo install cargo-instruments\n$ cargo instruments -t Allocations --release\n\n# Request timing (built into Syntara logging)\nRUST_LOG=debug syntara serve\n# Output: method=GET uri=/api/users status=200 elapsed=1.2ms`}
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Performance Checklist</h2>
      <ul className="space-y-3 text-[15px] text-gray-500">
        {[
          "Use release builds (syntara build) — debug builds are 10-100x slower",
          "Enable LTO for production (--lto flag)",
          "Size connection pools to match your database's capacity",
          "Add database indexes for frequently queried columns",
          "Use LIMIT/OFFSET for large result sets",
          "Enable response compression (gzip/brotli)",
          "Cache expensive computations in Redis",
          "Profile before optimizing — measure, don't guess",
        ].map((tip, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">✓</span>
            <span>{tip}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
