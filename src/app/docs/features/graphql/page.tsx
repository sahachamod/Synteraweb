import CodeBlock from "@/components/docs/CodeBlock";
import Tabs from "@/components/docs/Tabs";

export default function GraphQLPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Classical Cryptography</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Battle-tested symmetric and asymmetric cryptography — AES-256-GCM, ChaCha20-Poly1305, Ed25519, ECDSA, RSA, and X25519 key exchange.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Classical Modes</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Mode</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Type</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Use Case</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { mode: "aes-256-gcm", type: "Symmetric AEAD", use: "Fast authenticated encryption" },
              { mode: "chacha20-poly1305", type: "Symmetric AEAD", use: "Mobile/embedded, constant-time" },
              { mode: "ed25519", type: "Signature", use: "Fast digital signatures" },
              { mode: "ecdsa-p256", type: "Signature", use: "WebAuthn, TLS compatible" },
              { mode: "rsa-4096", type: "Signature/Encryption", use: "Legacy systems, certificates" },
              { mode: "x25519", type: "Key Exchange", use: "Diffie-Hellman key agreement" },
            ].map((m) => (
              <tr key={m.mode} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{m.mode}</td>
                <td className="px-4 py-2.5 text-gray-500">{m.type}</td>
                <td className="px-4 py-2.5 text-gray-500">{m.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Symmetric Encryption</h2>
      <Tabs
        tabs={[
          {
            label: "AES-256-GCM",
            content: (
              <CodeBlock
                code={`use syntara_crypto::encryption::Encryptor;\n\nlet key = Encryptor::generate_key();\nlet encryptor = Encryptor::new_aes256gcm(&key);\n\nlet plaintext = b"Sensitive user data";\nlet ciphertext = encryptor.encrypt(plaintext)?;\nlet decrypted = encryptor.decrypt(&ciphertext)?;\n\nassert_eq!(plaintext.as_slice(), decrypted.as_slice());`}
                lang="rust"
              />
            ),
          },
          {
            label: "ChaCha20",
            content: (
              <CodeBlock
                code={`use syntara_crypto::encryption::Encryptor;\n\nlet key = Encryptor::generate_key();\nlet encryptor = Encryptor::new_chacha20(&key);\n\nlet ciphertext = encryptor.encrypt(b"User credentials")?;\nlet plaintext = encryptor.decrypt(&ciphertext)?;`}
                lang="rust"
              />
            ),
          },
        ]}
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Digital Signatures</h2>
      <CodeBlock
        code={`use syntara_crypto::signing::Signer;\n\n// Ed25519 — fast, compact signatures\nlet (pk, sk) = Signer::keygen_ed25519();\nlet sig = Signer::sign_ed25519(&sk, b"message");\nassert!(Signer::verify_ed25519(&pk, b"message", &sig));`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Password Hashing</h2>
      <CodeBlock
        code={`use syntara_crypto::hashing::PasswordHasher;\n\n// Argon2id (recommended)\nlet hash = PasswordHasher::argon2_hash("user_password")?;\nlet valid = PasswordHasher::argon2_verify("user_password", &hash)?;\n\n// Bcrypt\nlet hash = PasswordHasher::bcrypt_hash("user_password", 12)?;\nlet valid = PasswordHasher::bcrypt_verify("user_password", &hash)?;\n\n// Scrypt\nlet hash = PasswordHasher::scrypt_hash("user_password")?;`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">CLI Tools</h2>
      <CodeBlock code={`# Hash a password\n$ syntara crypto hash "mypassword" --algorithm argon2\n$argon2id$v=19$m=65536,t=3,p=4$...\n\n# Verify a password\n$ syntara crypto verify "mypassword" "$argon2id$v=19$..."\n✓ Password matches\n\n# Benchmark algorithms\n$ syntara crypto benchmark\n  Argon2id:  245ms\n  Bcrypt:    189ms\n  Scrypt:    312ms\n\n# Encrypt/decrypt data\n$ syntara crypto encrypt "secret data"\n$ syntara crypto decrypt "encrypted_base64..."`} />
    </div>
  );
}
