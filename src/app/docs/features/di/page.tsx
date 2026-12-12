import CodeBlock from "@/components/docs/CodeBlock";

export default function DIPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Post-Quantum Cryptography</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Syntara includes NIST-standardized post-quantum cryptographic algorithms out of the box — ML-KEM for key encapsulation, ML-DSA for digital signatures, and SLH-DSA for hash-based signing.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Post-Quantum Modes</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Mode</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">KEM</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Signature</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Use Case</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { mode: "pqc-mlkem1024-mldsa87", kem: "ML-KEM-1024", sig: "ML-DSA-87", use: "Maximum post-quantum security" },
              { mode: "pqc-mlkem768-mldsa65", kem: "ML-KEM-768", sig: "ML-DSA-65", use: "Balanced PQ security" },
              { mode: "pqc-slhdsa-shake-256f", kem: "—", sig: "SLH-DSA-SHAKE-256f", use: "Hash-based signing (conservative)" },
            ].map((m) => (
              <tr key={m.mode} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand text-xs">{m.mode}</td>
                <td className="px-4 py-2.5 text-gray-500">{m.kem}</td>
                <td className="px-4 py-2.5 text-gray-500">{m.sig}</td>
                <td className="px-4 py-2.5 text-gray-500">{m.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Configuration</h2>
      <CodeBlock
        code={`# syntara.toml\n[crypto]\nmode = "pqc-mlkem1024-mldsa87"\nkem = "ml-kem-1024"\nsign = "ml-dsa-87"\ncipher = "aes-256-gcm"`}
        filename="syntara.toml"
        lang="toml"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">ML-KEM Key Encapsulation</h2>
      <CodeBlock
        code={`use syntara_crypto::pqc::PqcKem;\n\n// Generate ML-KEM-1024 keypair\nlet (public_key, secret_key) = PqcKem::keygen_mlkem1024();\n\n// Encapsulate — sender gets (ciphertext, shared_secret)\nlet (ciphertext, shared_secret_sender) = PqcKem::encapsulate(&public_key);\n\n// Decapsulate — receiver recovers the same shared secret\nlet shared_secret_receiver = PqcKem::decapsulate(&secret_key, &ciphertext);\n\nassert_eq!(shared_secret_sender, shared_secret_receiver);`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">ML-DSA Digital Signatures</h2>
      <CodeBlock
        code={`use syntara_crypto::signing::PqcSigner;\n\n// Generate ML-DSA-87 keypair\nlet (public_key, signing_key) = PqcSigner::keygen_mldsa87();\n\n// Sign a message\nlet message = b"Important transaction data";\nlet signature = PqcSigner::sign(&signing_key, message);\n\n// Verify signature\nlet valid = PqcSigner::verify(&public_key, message, &signature);\nassert!(valid);`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Generate PQ Keys via CLI</h2>
      <CodeBlock code={`# Generate ML-KEM keypair\n$ syntara crypto pqc-keygen --algorithm kyber --output keys/\n\n✓ Public key:  keys/pqc_public.key\n✓ Secret key:  keys/pqc_secret.key\n\n# Generate ML-DSA keypair\n$ syntara crypto pqc-keygen --algorithm dilithium --output keys/\n\n✓ Public key:  keys/sign_public.key\n✓ Signing key: keys/sign_secret.key`} />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Audit Crypto Config</h2>
      <CodeBlock code={`$ syntara crypto audit\n\n✓ Mode: pqc-mlkem1024-mldsa87\n✓ KEM: ML-KEM-1024 (NIST Level 5)\n✓ Signature: ML-DSA-87 (NIST Level 5)\n✓ Cipher: AES-256-GCM\n✓ All keys present and valid`} />
    </div>
  );
}
