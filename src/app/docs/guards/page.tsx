import CodeBlock from "@/components/docs/CodeBlock";

export default function GuardsPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Guards</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Guards are authentication and authorization middleware that protect routes. Syntara guards check credentials, roles, and permissions before allowing access.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Generate a Guard</h2>
      <CodeBlock code={`$ syntara g guard admin\n\nCREATE src/app/guards/admin_guard.rs`} />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">JWT Authentication Guard</h2>
      <CodeBlock
        code={`use axum::{\n    extract::Request,\n    middleware::Next,\n    response::IntoResponse,\n    http::{StatusCode, header},\n};\nuse jsonwebtoken::{decode, DecodingKey, Validation, Algorithm};\nuse serde::{Deserialize, Serialize};\n\n#[derive(Debug, Serialize, Deserialize, Clone)]\npub struct Claims {\n    pub sub: i32,\n    pub email: String,\n    pub role: String,\n    pub exp: usize,\n}\n\npub async fn jwt_guard(\n    mut request: Request,\n    next: Next,\n) -> Result<impl IntoResponse, StatusCode> {\n    let token = request.headers()\n        .get(header::AUTHORIZATION)\n        .and_then(|v| v.to_str().ok())\n        .and_then(|v| v.strip_prefix("Bearer "))\n        .ok_or(StatusCode::UNAUTHORIZED)?;\n\n    let claims = decode::<Claims>(\n        token,\n        &DecodingKey::from_secret(b"your-jwt-secret"),\n        &Validation::new(Algorithm::HS256),\n    ).map_err(|_| StatusCode::UNAUTHORIZED)?\n    .claims;\n\n    request.extensions_mut().insert(claims);\n    Ok(next.run(request).await)\n}`}
        filename="src/app/guards/jwt_guard.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Role-Based Guard (RBAC)</h2>
      <CodeBlock
        code={`pub fn require_role(allowed: &'static [&'static str]) -> impl Fn(\n    Request, Next,\n) -> std::pin::Pin<Box<dyn std::future::Future<Output = Result<axum::response::Response, StatusCode>> + Send>> + Clone {\n    move |request: Request, next: Next| {\n        let allowed = allowed.to_vec();\n        Box::pin(async move {\n            let claims = request.extensions()\n                .get::<Claims>()\n                .ok_or(StatusCode::UNAUTHORIZED)?;\n\n            if !allowed.contains(&claims.role.as_str()) {\n                return Err(StatusCode::FORBIDDEN);\n            }\n\n            Ok(next.run(request).await)\n        })\n    }\n}`}
        filename="src/app/guards/role_guard.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Apply Guards to Routes</h2>
      <CodeBlock
        code={`use axum::{middleware, Router};\nuse crate::app::guards::{jwt_guard, role_guard};\n\npub fn routes() -> Router<AppState> {\n    let public = Router::new()\n        .route("/auth/login", post(auth_controller::login))\n        .route("/auth/register", post(auth_controller::register));\n\n    let authenticated = Router::new()\n        .route("/profile", get(profile_controller::show))\n        .route("/settings", put(settings_controller::update))\n        .layer(middleware::from_fn(jwt_guard::jwt_guard));\n\n    let admin = Router::new()\n        .route("/admin/users", get(admin_controller::users))\n        .route("/admin/stats", get(admin_controller::stats))\n        .layer(middleware::from_fn(jwt_guard::jwt_guard))\n        .layer(middleware::from_fn(role_guard::require_role(&["admin"])));\n\n    Router::new()\n        .merge(public)\n        .nest("/api", authenticated)\n        .nest("/api", admin)\n}`}
        filename="src/routes/api.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Access Authenticated User</h2>
      <CodeBlock
        code={`use axum::Extension;\nuse crate::app::guards::jwt_guard::Claims;\n\npub async fn profile(\n    Extension(claims): Extension<Claims>,\n    State(state): State<AppState>,\n) -> impl IntoResponse {\n    let user = state.db.query("SELECT * FROM users WHERE id = $1")\n        .bind(claims.sub)\n        .fetch_one().await.unwrap();\n\n    Json(user)\n}`}
        lang="rust"
      />
    </div>
  );
}
