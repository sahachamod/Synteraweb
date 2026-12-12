import CodeBlock from "@/components/docs/CodeBlock";

export default function CLIConfigPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">CLI Configuration</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Configure your Syntara project via <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">syntara.toml</code> and <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">.env</code>.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">syntara.toml</h2>
      <CodeBlock
        code={`[app]\nname = "my-app"\nversion = "0.1.0"\nenvironment = "development"\n\n[server]\nhost = "127.0.0.1"\nport = 3000\nworkers = 4\n\n[database]\ntype = "postgres"\ndriver = "postgres"\nhost = "127.0.0.1"\nport = 5432\nname = "my_app"\npool_size = 10\n\n[crypto]\nmode = "pqc-mlkem1024-mldsa87"\nkem = "ml-kem-1024"\nsign = "ml-dsa-87"\ncipher = "aes-256-gcm"\n\n[auth]\njwt_expiry = "1h"\nsession_lifetime = "24h"\nbcrypt_rounds = 12\n\n[mail]\ndriver = "smtp"\nhost = "smtp.example.com"\nport = 587\nfrom = "noreply@example.com"\n\n[cors]\nallow_origins = ["http://localhost:3000"]\nallow_methods = ["GET", "POST", "PUT", "DELETE"]\nallow_headers = ["Content-Type", "Authorization"]`}
        filename="syntara.toml"
        lang="toml"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Configuration Options</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Section</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Key</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { s: "[database]", k: "type", d: "Database type (postgres, mysql, sqlite, mongodb, redis, etc.)" },
              { s: "[database]", k: "driver", d: "Connection driver identifier" },
              { s: "[database]", k: "pool_size", d: "Connection pool size (default: 10)" },
              { s: "[crypto]", k: "mode", d: "Crypto mode identifier from 18 available modes" },
              { s: "[crypto]", k: "kem", d: "Key encapsulation mechanism (ml-kem-1024, x25519, etc.)" },
              { s: "[crypto]", k: "sign", d: "Digital signature algorithm (ml-dsa-87, ed25519, etc.)" },
              { s: "[crypto]", k: "cipher", d: "Symmetric cipher (aes-256-gcm, chacha20-poly1305)" },
              { s: "[server]", k: "workers", d: "Number of worker threads (default: CPU cores)" },
              { s: "[auth]", k: "jwt_expiry", d: "JWT token expiration time" },
              { s: "[mail]", k: "driver", d: "Mail driver (smtp, sendgrid, ses)" },
            ].map((o, i) => (
              <tr key={i} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-gray-400">{o.s}</td>
                <td className="px-4 py-2.5 font-mono text-brand">{o.k}</td>
                <td className="px-4 py-2.5 text-gray-500">{o.d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">.env File</h2>
      <CodeBlock
        code={`DB_DRIVER=postgres\nDB_TYPE=postgres\nDB_CONNECTION_STRING=postgres://{user}:{pass}@{host}:{port}/{db}\nDB_HOST=127.0.0.1\nDB_PORT=5432\nDB_NAME=my_app\nDB_USER=postgres\nDB_PASSWORD=secret\n\nCRYPTO_MODE=pqc-mlkem1024-mldsa87\nCRYPTO_KEM=ml-kem-1024\nCRYPTO_SIGN=ml-dsa-87\nCRYPTO_CIPHER=aes-256-gcm\n\nAPP_KEY=base64:...\nJWT_SECRET=...\nSESSION_SECRET=...\nCSRF_SECRET=...\n\nSYNTARA_ENV=development`}
        filename=".env"
        lang="bash"
      />
      <p className="text-[15px] text-gray-500 mt-4">
        Use <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">syntara env validate</code> to check for missing or invalid values,
        and <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">syntara env setup</code> to create .env from .env.example.
      </p>
    </div>
  );
}
