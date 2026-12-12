import CodeBlock from "@/components/docs/CodeBlock";

export default function GuardsPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Guards</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Guards are authentication and authorization middleware that protect routes. Syntara ships with <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">auth_guard</code>, <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">RoleGuard</code>, and <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">PermissionGuard</code> in <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">syntara-core</code>.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Generate a Guard</h2>
      <CodeBlock code={`$ syntara g guard admin\n\nCREATE src/app/guards/admin.rs`} />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">auth_guard — JWT Authentication</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        The built-in <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">auth_guard</code> extracts the Bearer token, validates it via <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">JwtManager</code>, and injects an <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">AuthUser</code> into request extensions.
      </p>
      <CodeBlock
        code={`use syntara_core::auth::guard::auth_guard;\nuse syntara_core::auth::AuthUser;\nuse axum::body::Body;\nuse axum::http::Request;\nuse axum::middleware::Next;\nuse axum::response::Response;\n\n// auth_guard does the following:\n// 1. Reads JwtManager from request extensions\n// 2. Extracts Bearer token from Authorization header\n// 3. Validates token → Claims { sub, email, roles, exp, iat }\n// 4. Builds AuthUser { id, email, roles, permissions }\n// 5. Inserts AuthUser into request extensions\npub async fn auth_guard(\n    mut request: Request<Body>,\n    next: Next,\n) -> Result<Response, SyntaraError> {\n    // ... validates JWT, injects AuthUser\n    Ok(next.run(request).await)\n}`}
        filename="syntara-core/src/auth/guard.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">AuthUser</h2>
      <CodeBlock
        code={`// Injected by auth_guard into request extensions\npub struct AuthUser {\n    pub id: i64,\n    pub email: String,\n    pub roles: HashSet<String>,\n    pub permissions: HashSet<String>,\n}\n\nimpl AuthUser {\n    pub fn has_role(&self, role: &str) -> bool;\n    pub fn has_permission(&self, perm: &str) -> bool;\n    pub fn has_all_permissions(&self, perms: &[&str]) -> bool;\n}`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">RoleGuard — RBAC</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Check that the authenticated user has the required roles. Supports <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">any</code> (at least one role matches) or <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">all</code> (every role required).
      </p>
      <CodeBlock
        code={`use syntara_core::auth::guard::RoleGuard;\n\n// Require ANY of these roles (user OR admin)\nlet guard = RoleGuard::any(vec!["user".into(), "admin".into()]);\n\n// Require ALL of these roles (must be both editor AND reviewer)\nlet guard = RoleGuard::all(vec!["editor".into(), "reviewer".into()]);\n\n// Use as middleware\nlet admin_routes = Router::new()\n    .route("/admin/users", get(admin_controller::users))\n    .route("/admin/stats", get(admin_controller::stats))\n    .layer(middleware::from_fn(auth_guard))\n    .layer(middleware::from_fn(\n        RoleGuard::any(vec!["admin".into()]).check\n    ));`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">PermissionGuard — Fine-Grained Access</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Check specific permissions instead of roles. Same <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">any</code>/<code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">all</code> pattern.
      </p>
      <CodeBlock
        code={`use syntara_core::auth::guard::PermissionGuard;\n\n// User needs at least one of these permissions\nlet guard = PermissionGuard::any(vec![\n    "posts.create".into(),\n    "posts.edit".into(),\n]);\n\n// User needs ALL of these permissions\nlet guard = PermissionGuard::all(vec![\n    "users.read".into(),\n    "users.write".into(),\n    "users.delete".into(),\n]);`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Apply Guards to Routes</h2>
      <CodeBlock
        code={`use axum::{middleware, Router};\nuse syntara_core::auth::guard::{auth_guard, RoleGuard, PermissionGuard};\n\npub fn routes() -> Router<AppState> {\n    // Public — no auth required\n    let public = Router::new()\n        .route("/auth/login", post(auth_controller::login))\n        .route("/auth/register", post(auth_controller::register));\n\n    // Authenticated — any valid JWT\n    let authenticated = Router::new()\n        .route("/profile", get(profile_controller::show))\n        .route("/auth/me", get(auth_controller::me))\n        .layer(middleware::from_fn(auth_guard));\n\n    // Admin — requires "admin" role\n    let admin = Router::new()\n        .route("/admin/users", get(admin_controller::users))\n        .route("/admin/stats", get(admin_controller::stats))\n        .layer(middleware::from_fn(auth_guard))\n        .layer(middleware::from_fn(\n            RoleGuard::any(vec!["admin".into()]).check\n        ));\n\n    // Editor — requires specific permissions\n    let editor = Router::new()\n        .route("/posts", post(posts_controller::store))\n        .route("/posts/:id", put(posts_controller::update))\n        .layer(middleware::from_fn(auth_guard))\n        .layer(middleware::from_fn(\n            PermissionGuard::any(vec!["posts.create".into(), "posts.edit".into()]).check\n        ));\n\n    Router::new()\n        .merge(public)\n        .nest("/api", authenticated)\n        .nest("/api", admin)\n        .nest("/api", editor)\n}`}
        filename="src/routes/api.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Access Authenticated User</h2>
      <CodeBlock
        code={`use axum::Extension;\nuse syntara_core::auth::AuthUser;\n\npub async fn profile(\n    Extension(user): Extension<AuthUser>,\n) -> impl IntoResponse {\n    Json(json!({\n        "id": user.id,\n        "email": user.email,\n        "roles": user.roles,\n        "is_admin": user.has_role("admin"),\n        "can_edit": user.has_permission("posts.edit"),\n    }))\n}`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Generate Security Keys</h2>
      <CodeBlock code={`# Generate all security keys at once\n$ syntara key all\n\n✓ APP_KEY generated\n✓ JWT_SECRET generated\n✓ SESSION_SECRET generated\n✓ CSRF_SECRET generated\n\n# Or generate individually\n$ syntara key generate        # App key\n$ syntara key jwt             # JWT secret\n$ syntara key session         # Session secret\n$ syntara key csrf            # CSRF secret\n$ syntara key rotate          # Rotate app key`} />
    </div>
  );
}
