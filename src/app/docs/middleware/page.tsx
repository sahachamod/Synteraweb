import CodeBlock from "@/components/docs/CodeBlock";

export default function MiddlewarePage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Middleware</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Middleware intercepts requests before they reach controllers and can transform both requests and responses. Syntara middleware uses Axum&apos;s layer system.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Generate Middleware</h2>
      <CodeBlock code={`$ syntara g middleware rate_limiter\n\nCREATE src/app/http/middleware/rate_limiter.rs`} />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Custom Middleware</h2>
      <CodeBlock
        code={`use axum::{\n    extract::Request,\n    middleware::Next,\n    response::IntoResponse,\n    http::StatusCode,\n};\nuse std::time::Instant;\nuse tracing::info;\n\npub async fn logging(\n    request: Request,\n    next: Next,\n) -> impl IntoResponse {\n    let method = request.method().clone();\n    let uri = request.uri().clone();\n    let start = Instant::now();\n\n    let response = next.run(request).await;\n\n    let elapsed = start.elapsed();\n    info!(%method, %uri, status = %response.status(), ?elapsed, "Request handled");\n\n    response\n}`}
        filename="src/app/http/middleware/logging.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Auth Middleware</h2>
      <CodeBlock
        code={`use axum::{\n    extract::Request,\n    middleware::Next,\n    response::IntoResponse,\n    http::{StatusCode, header},\n};\n\npub async fn require_auth(\n    request: Request,\n    next: Next,\n) -> Result<impl IntoResponse, StatusCode> {\n    let auth_header = request.headers()\n        .get(header::AUTHORIZATION)\n        .and_then(|v| v.to_str().ok());\n\n    match auth_header {\n        Some(token) if token.starts_with("Bearer ") => {\n            Ok(next.run(request).await)\n        }\n        _ => Err(StatusCode::UNAUTHORIZED),\n    }\n}`}
        filename="src/app/http/middleware/auth.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">CORS Middleware</h2>
      <CodeBlock
        code={`use axum::http::{HeaderValue, Method};\nuse tower_http::cors::CorsLayer;\n\nlet cors = CorsLayer::new()\n    .allow_origin("http://localhost:3000".parse::<HeaderValue>().unwrap())\n    .allow_methods([Method::GET, Method::POST, Method::PUT, Method::DELETE])\n    .allow_headers([header::CONTENT_TYPE, header::AUTHORIZATION]);`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Apply Middleware</h2>
      <CodeBlock
        code={`use axum::{middleware, Router};\nuse crate::app::http::middleware::{logging, auth, rate_limiter};\n\npub fn routes() -> Router<AppState> {\n    let public = Router::new()\n        .route("/health", get(health_controller::check))\n        .route("/auth/login", post(auth_controller::login));\n\n    let protected = Router::new()\n        .route("/users", get(users_controller::index))\n        .route("/users/:id", get(users_controller::show))\n        .layer(middleware::from_fn(auth::require_auth));\n\n    Router::new()\n        .merge(public)\n        .merge(protected)\n        .layer(middleware::from_fn(logging::logging))\n        .layer(middleware::from_fn(rate_limiter::rate_limit))\n}`}
        filename="src/routes/api.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Built-in Middleware</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Middleware</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { n: "CORS", d: "Cross-Origin Resource Sharing headers" },
              { n: "CSRF Protection", d: "Cross-Site Request Forgery tokens for form submissions" },
              { n: "Rate Limiting", d: "Request throttling per IP or token" },
              { n: "Request Logging", d: "Structured logging with tracing" },
              { n: "Compression", d: "Gzip/Brotli response compression" },
              { n: "Request ID", d: "Unique ID for request tracing" },
              { n: "Timeout", d: "Request timeout enforcement" },
            ].map((m) => (
              <tr key={m.n} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-semibold text-navy">{m.n}</td>
                <td className="px-4 py-2.5 text-gray-500">{m.d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
