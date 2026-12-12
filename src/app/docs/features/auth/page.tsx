import CodeBlock from "@/components/docs/CodeBlock";
import Tabs from "@/components/docs/Tabs";

export default function AuthPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Migrations &amp; Authentication</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Track database schema changes with version-controlled migrations, and secure your API with Syntara&apos;s built-in JWT authentication system.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Generate a Migration</h2>
      <CodeBlock code={`$ syntara g migration create_posts_table\n\nCREATE database/migrations/2024_01_15_120000_create_posts_table.rs`} />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Migration File</h2>
      <CodeBlock
        code={`pub async fn up(db: &Database) {\n    db.execute("\n        CREATE TABLE posts (\n            id SERIAL PRIMARY KEY,\n            title VARCHAR(200) NOT NULL,\n            body TEXT NOT NULL,\n            slug VARCHAR(200) NOT NULL UNIQUE,\n            published BOOLEAN DEFAULT false,\n            author_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,\n            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n        )\n    ").await.unwrap();\n\n    db.execute("CREATE INDEX idx_posts_slug ON posts(slug)").await.unwrap();\n    db.execute("CREATE INDEX idx_posts_author ON posts(author_id)").await.unwrap();\n}\n\npub async fn down(db: &Database) {\n    db.execute("DROP TABLE IF EXISTS posts CASCADE").await.unwrap();\n}`}
        filename="database/migrations/2024_01_15_120000_create_posts_table.rs"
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
              { cmd: "syntara db create", desc: "Create the database" },
              { cmd: "syntara db drop --force", desc: "Drop the database (skip confirmation)" },
              { cmd: "syntara db seed", desc: "Run database seeders" },
              { cmd: "syntara db seed --class users", desc: "Run a specific seeder" },
            ].map((c) => (
              <tr key={c.cmd} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{c.cmd}</td>
                <td className="px-4 py-2.5 text-gray-500">{c.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">JWT Authentication — JwtManager</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Syntara&apos;s <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">JwtManager</code> supports HS256, HS384, HS512, and RS256 algorithms, with access/refresh token pairs and RSA key support.
      </p>
      <Tabs
        tabs={[
          {
            label: "HMAC (HS256)",
            content: (
              <CodeBlock
                code={`use syntara_core::auth::jwt::{JwtManager, Claims};\n\nlet jwt = JwtManager::new("your-secret-key");\n\n// Generate access token (1 hour)\nlet token = jwt.generate_access_token(\n    "user_123",\n    "alice@example.com",\n    vec!["user".into(), "editor".into()],\n)?;\n\n// Validate token → Claims\nlet claims = jwt.validate_token(&token)?;\nassert_eq!(claims.sub, "user_123");\nassert_eq!(claims.email, "alice@example.com");\nassert_eq!(claims.roles, vec!["user", "editor"]);\n\n// Refresh an expiring token\nlet new_token = jwt.refresh_token(&token)?;`}
                lang="rust"
              />
            ),
          },
          {
            label: "RSA (RS256)",
            content: (
              <CodeBlock
                code={`use syntara_core::auth::jwt::{JwtManager, JwtAlgorithm};\n\nlet private_key = std::fs::read("keys/private.pem")?;\nlet public_key = std::fs::read("keys/public.pem")?;\n\nlet jwt = JwtManager::new("unused-for-rsa")\n    .with_rsa_keys(&private_key, &public_key)?;\n\nlet token = jwt.generate_access_token(\n    "user_123",\n    "alice@example.com",\n    vec!["admin".into()],\n)?;`}
                lang="rust"
              />
            ),
          },
          {
            label: "Custom Expiry",
            content: (
              <CodeBlock
                code={`use syntara_core::auth::jwt::JwtManager;\n\nlet jwt = JwtManager::new("secret")\n    .with_algorithm(JwtAlgorithm::HS512)\n    .with_expiry(\n        1800,     // access token: 30 minutes\n        2592000,  // refresh token: 30 days\n    );\n\n// Separate access and refresh tokens\nlet access = jwt.generate_access_token("id", "email", roles)?;\nlet refresh = jwt.generate_refresh_token("id", "email")?;`}
                lang="rust"
              />
            ),
          },
        ]}
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Claims Struct</h2>
      <CodeBlock
        code={`#[derive(Debug, Clone, Serialize, Deserialize)]\npub struct Claims {\n    pub sub: String,       // User ID\n    pub email: String,     // User email\n    pub roles: Vec<String>,// User roles\n    pub exp: usize,        // Expiration timestamp\n    pub iat: usize,        // Issued-at timestamp\n    pub custom: Value,     // Optional custom JSON data\n}`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">JWT Algorithms</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Algorithm</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Type</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Use Case</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { alg: "HS256", type: "HMAC-SHA256", use: "Default — fast, symmetric secret" },
              { alg: "HS384", type: "HMAC-SHA384", use: "Longer digest, same performance" },
              { alg: "HS512", type: "HMAC-SHA512", use: "Maximum HMAC security" },
              { alg: "RS256", type: "RSA-SHA256", use: "Asymmetric — public/private key pair" },
            ].map((a) => (
              <tr key={a.alg} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{a.alg}</td>
                <td className="px-4 py-2.5 text-gray-500">{a.type}</td>
                <td className="px-4 py-2.5 text-gray-500">{a.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Generate Auth Pages</h2>
      <CodeBlock code={`# Generate sign-in page + backend auth controller + migration\n$ syntara g signin\n\n# Generate sign-up page (shares auth controller)\n$ syntara g signup\n\n# Auto-generated API endpoints:\nPOST /auth/register   Register a new user\nPOST /auth/login      Sign in and get JWT token\nGET  /auth/me         Get current user (requires Bearer token)`} />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Seeders</h2>
      <CodeBlock
        code={`// database/seeders/users_seeder.rs\npub async fn run(db: &Database) {\n    let users = vec![\n        ("Admin", "admin@example.com", "admin"),\n        ("Alice", "alice@example.com", "user"),\n        ("Bob", "bob@example.com", "user"),\n    ];\n\n    for (name, email, role) in users {\n        db.query(\n            "INSERT INTO users (name, email, role) VALUES ($1, $2, $3)"\n        ).bind(name).bind(email).bind(role)\n        .execute().await.unwrap();\n    }\n}`}
        filename="database/seeders/users_seeder.rs"
        lang="rust"
      />
    </div>
  );
}
