import CodeBlock from "@/components/docs/CodeBlock";

export default function WebSocketsPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Hybrid Cryptography</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Combine classical and post-quantum algorithms for defense-in-depth — if either algorithm holds, the system is secure.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Hybrid Modes</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Mode</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Classical</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Post-Quantum</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Use Case</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { mode: "hybrid-mlkem1024-x25519", classical: "X25519", pq: "ML-KEM-1024", use: "Maximum hybrid key exchange" },
              { mode: "hybrid-mldsa87-ed25519", classical: "Ed25519", pq: "ML-DSA-87", use: "Dual-signed documents" },
              { mode: "hybrid-mlkem768-ecdh", classical: "ECDH P-256", pq: "ML-KEM-768", use: "TLS-compatible hybrid" },
            ].map((m) => (
              <tr key={m.mode} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand text-xs">{m.mode}</td>
                <td className="px-4 py-2.5 text-gray-500">{m.classical}</td>
                <td className="px-4 py-2.5 text-gray-500">{m.pq}</td>
                <td className="px-4 py-2.5 text-gray-500">{m.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Hybrid Key Exchange</h2>
      <CodeBlock
        code={`use syntara_crypto::pqc::PqcKem;\nuse syntara_crypto::key_management::KeyExchange;\n\n// Classical: X25519\nlet (x25519_pk, x25519_sk) = KeyExchange::x25519_keygen();\n\n// Post-Quantum: ML-KEM-1024\nlet (mlkem_pk, mlkem_sk) = PqcKem::keygen_mlkem1024();\n\n// Hybrid encapsulation: combines both shared secrets\nlet (ciphertext, hybrid_secret) = PqcKem::hybrid_encapsulate(\n    &mlkem_pk,\n    &x25519_pk,\n);\n\n// Hybrid decapsulation\nlet recovered_secret = PqcKem::hybrid_decapsulate(\n    &mlkem_sk,\n    &x25519_sk,\n    &ciphertext,\n);\n\nassert_eq!(hybrid_secret, recovered_secret);`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Hybrid Signatures</h2>
      <CodeBlock
        code={`use syntara_crypto::signing::{PqcSigner, Signer};\n\n// Generate both keypairs\nlet (ed25519_pk, ed25519_sk) = Signer::keygen_ed25519();\nlet (mldsa_pk, mldsa_sk) = PqcSigner::keygen_mldsa87();\n\nlet message = b"Critical financial transaction";\n\n// Sign with both algorithms\nlet classical_sig = Signer::sign_ed25519(&ed25519_sk, message);\nlet pq_sig = PqcSigner::sign(&mldsa_sk, message);\n\n// Verify both — both must pass\nlet valid = Signer::verify_ed25519(&ed25519_pk, message, &classical_sig)\n    && PqcSigner::verify(&mldsa_pk, message, &pq_sig);`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Configuration</h2>
      <CodeBlock
        code={`# syntara.toml — hybrid mode\n[crypto]\nmode = "hybrid-mlkem1024-x25519"\nkem = "ml-kem-1024+x25519"\nsign = "ml-dsa-87+ed25519"\ncipher = "aes-256-gcm"`}
        filename="syntara.toml"
        lang="toml"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Advanced Crypto Modes</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Mode</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { mode: "hmac-sha256", desc: "HMAC message authentication codes" },
              { mode: "hkdf-sha256", desc: "Key derivation function" },
              { mode: "argon2id", desc: "Password hashing (memory-hard)" },
              { mode: "bcrypt", desc: "Password hashing (time-tested)" },
              { mode: "scrypt", desc: "Password hashing (memory-hard)" },
              { mode: "none", desc: "No cryptography (development only)" },
            ].map((m) => (
              <tr key={m.mode} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{m.mode}</td>
                <td className="px-4 py-2.5 text-gray-500">{m.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-12 p-6 bg-amber-50 border border-amber-200 rounded-lg">
        <h3 className="text-base font-bold text-amber-800 mb-2">Why Hybrid?</h3>
        <p className="text-sm text-amber-700 leading-relaxed">
          Quantum computers may break classical cryptography (RSA, ECC, X25519) within the next decade. Hybrid mode combines classical algorithms with post-quantum ones — if either holds, your data remains secure. This provides a smooth migration path.
        </p>
      </div>
    </div>
  );
}
