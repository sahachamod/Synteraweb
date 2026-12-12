import CodeBlock from "@/components/docs/CodeBlock";

export default function ModulesPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Routing</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Syntara uses Axum&apos;s powerful router under the hood. Routes are defined in <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">src/routes/</code> and registered in the application bootstrap.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Route Files</h2>
      <CodeBlock
        code={`// API routes — stateless, JWT auth\nuse axum::routing::{get, post, put, delete};\nuse axum::Router;\nuse crate::app::http::controllers::*;\n\npub fn api_routes() -> Router<AppState> {\n    Router::new()\n        .route("/users", get(users_controller::index).post(users_controller::store))\n        .route("/users/:id", get(users_controller::show)\n            .put(users_controller::update)\n            .delete(users_controller::destroy))\n        .route("/auth/login", post(auth_controller::login))\n        .route("/auth/register", post(auth_controller::register))\n}`}
        filename="src/routes/api.rs"
        lang="rust"
      />

      <CodeBlock
        code={`// Web routes — session-based, CSRF protection\npub fn web_routes() -> Router<AppState> {\n    Router::new()\n        .route("/", get(home_controller::index))\n        .route("/dashboard", get(dashboard_controller::index))\n        .route("/health", get(health_controller::check))\n}`}
        filename="src/routes/web.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">App Bootstrap</h2>
      <CodeBlock
        code={`use syntara_core::prelude::*;\n\npub async fn create_app() -> Router {\n    let config = Config::load();\n    let state = AppState::new(config.clone());\n\n    SyntaraRouter::new()\n        .route("/", get(home_controller::index))\n        .route("/health", get(health_controller::check))\n        .nest("/api", api_routes())\n        .with_state(state)\n}`}
        filename="src/bootstrap/app.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Route Parameters</h2>
      <CodeBlock
        code={`use axum::extract::{Path, Query};\nuse serde::Deserialize;\n\n// Path parameters\npub async fn show(Path(id): Path<i32>) -> impl IntoResponse {\n    Json(json!({ "id": id }))\n}\n\n// Query parameters\n#[derive(Deserialize)]\npub struct Pagination {\n    page: Option<u32>,\n    per_page: Option<u32>,\n}\n\npub async fn index(Query(params): Query<Pagination>) -> impl IntoResponse {\n    let page = params.page.unwrap_or(1);\n    let per_page = params.per_page.unwrap_or(20);\n    // ...\n}`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Route Groups &amp; Nesting</h2>
      <CodeBlock
        code={`Router::new()\n    .nest("/api/v1", v1_routes())\n    .nest("/api/v2", v2_routes())\n    .nest("/admin", admin_routes()\n        .layer(middleware::from_fn(require_admin))\n    )`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">List Routes</h2>
      <CodeBlock code={`$ syntara routes\n\n  METHOD  PATH              HANDLER\n  GET     /                 home_controller::index\n  GET     /health           health_controller::check\n  GET     /api/users        users_controller::index\n  POST    /api/users        users_controller::store\n  GET     /api/users/:id    users_controller::show\n  PUT     /api/users/:id    users_controller::update\n  DELETE  /api/users/:id    users_controller::destroy`} />
    </div>
  );
}
