import CodeBlock from "@/components/docs/CodeBlock";

export default function AuthPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Migrations</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Track database schema changes with version-controlled migrations. Each migration has an <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">up</code> and <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">down</code> function.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Generate a Migration</h2>
      <CodeBlock code={`$ syntara g migration create_posts_table\n\nCREATE database/migrations/2024_01_15_120000_create_posts_table.rs`} />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Migration File</h2>
      <CodeBlock
        code={`pub async fn up(db: &Database) {\n    db.execute("\n        CREATE TABLE posts (\n            id SERIAL PRIMARY KEY,\n            title VARCHAR(200) NOT NULL,\n            body TEXT NOT NULL,\n            slug VARCHAR(200) NOT NULL UNIQUE,\n            published BOOLEAN DEFAULT false,\n            author_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,\n            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n        )\n    ").await.unwrap();\n\n    db.execute("CREATE INDEX idx_posts_slug ON posts(slug)").await.unwrap();\n    db.execute("CREATE INDEX idx_posts_author ON posts(author_id)").await.unwrap();\n}\n\npub async fn down(db: &Database) {\n    db.execute("DROP TABLE IF EXISTS posts CASCADE").await.unwrap();\n}`}
        filename="database/migrations/2024_01_15_120000_create_posts_table.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Alter Table Migration</h2>
      <CodeBlock
        code={`pub async fn up(db: &Database) {\n    db.execute("\n        ALTER TABLE users\n        ADD COLUMN avatar_url VARCHAR(500),\n        ADD COLUMN bio TEXT,\n        ADD COLUMN last_login_at TIMESTAMP\n    ").await.unwrap();\n}\n\npub async fn down(db: &Database) {\n    db.execute("\n        ALTER TABLE users\n        DROP COLUMN IF EXISTS avatar_url,\n        DROP COLUMN IF EXISTS bio,\n        DROP COLUMN IF EXISTS last_login_at\n    ").await.unwrap();\n}`}
        filename="database/migrations/2024_01_20_add_profile_to_users.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Migration Commands</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Command</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { cmd: "syntara db migrate", desc: "Run all pending migrations" },
              { cmd: "syntara db migrate --step 1", desc: "Run only the next migration" },
              { cmd: "syntara db rollback", desc: "Rollback the last batch" },
              { cmd: "syntara db rollback --steps 3", desc: "Rollback the last 3 migrations" },
              { cmd: "syntara db reset", desc: "Drop all tables and re-migrate" },
              { cmd: "syntara db refresh", desc: "Reset and run all seeders" },
              { cmd: "syntara db status", desc: "Show which migrations have run" },
            ].map((c) => (
              <tr key={c.cmd} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{c.cmd}</td>
                <td className="px-4 py-2.5 text-gray-500">{c.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Seeders</h2>
      <CodeBlock
        code={`// database/seeders/users_seeder.rs\npub async fn run(db: &Database) {\n    let users = vec![\n        ("Admin", "admin@example.com", "admin"),\n        ("Alice", "alice@example.com", "user"),\n        ("Bob", "bob@example.com", "user"),\n    ];\n\n    for (name, email, role) in users {\n        db.query(\n            "INSERT INTO users (name, email, role) VALUES ($1, $2, $3)"\n        ).bind(name).bind(email).bind(role)\n        .execute().await.unwrap();\n    }\n}`}
        filename="database/seeders/users_seeder.rs"
        lang="rust"
      />
      <CodeBlock code={`$ syntara db seed\n\n[Syntara] Running seeders...\n✓ users_seeder\n✓ posts_seeder`} />
    </div>
  );
}
