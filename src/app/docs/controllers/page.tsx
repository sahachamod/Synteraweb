import CodeBlock from "@/components/docs/CodeBlock";

export default function ControllersPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Controllers</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Controllers handle incoming HTTP requests and return responses. In Syntara, controllers are plain async Rust functions that use Axum extractors.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Generate a Controller</h2>
      <CodeBlock code={`$ syntara g controller users --api\n\nCREATE src/app/http/controllers/users_controller.rs`} />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Basic Controller</h2>
      <CodeBlock
        code={`use syntara_core::prelude::*;\nuse crate::app::models::user::User;\n\npub async fn index(State(state): State<AppState>) -> impl IntoResponse {\n    let users: Vec<User> = state.db.query("SELECT * FROM users")\n        .fetch_all().await.unwrap();\n    Json(users)\n}\n\npub async fn show(\n    State(state): State<AppState>,\n    Path(id): Path<i32>,\n) -> impl IntoResponse {\n    match state.db.query("SELECT * FROM users WHERE id = $1")\n        .bind(id).fetch_optional().await.unwrap()\n    {\n        Some(user) => Json(user).into_response(),\n        None => StatusCode::NOT_FOUND.into_response(),\n    }\n}\n\npub async fn store(\n    State(state): State<AppState>,\n    Json(dto): Json<CreateUserDto>,\n) -> impl IntoResponse {\n    let user = state.db.query(\n        "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *"\n    ).bind(&dto.name).bind(&dto.email)\n    .fetch_one().await.unwrap();\n\n    (StatusCode::CREATED, Json(user))\n}\n\npub async fn update(\n    State(state): State<AppState>,\n    Path(id): Path<i32>,\n    Json(dto): Json<UpdateUserDto>,\n) -> impl IntoResponse {\n    let user = state.db.query(\n        "UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *"\n    ).bind(&dto.name).bind(&dto.email).bind(id)\n    .fetch_one().await.unwrap();\n\n    Json(user)\n}\n\npub async fn destroy(\n    State(state): State<AppState>,\n    Path(id): Path<i32>,\n) -> impl IntoResponse {\n    state.db.query("DELETE FROM users WHERE id = $1")\n        .bind(id).execute().await.unwrap();\n    StatusCode::NO_CONTENT\n}`}
        filename="src/app/http/controllers/users_controller.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Extractors</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Syntara re-exports Axum extractors from <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">syntara_core::prelude</code>:
      </p>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-navy">Extractor</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Source</th>
            <th className="text-left px-4 py-3 font-semibold text-navy">Use</th>
          </tr></thead>
          <tbody className="text-[13px]">
            {[
              { e: "Json<T>", src: "Request body", use: "Parse JSON body into T" },
              { e: "Path<T>", src: "URL segments", use: "Extract /users/:id" },
              { e: "Query<T>", src: "Query string", use: "Extract ?page=1&limit=20" },
              { e: "State<T>", src: "App state", use: "Database, config, shared state" },
              { e: "HeaderMap", src: "Headers", use: "Read request headers" },
              { e: "Extension<T>", src: "Middleware", use: "Data injected by middleware" },
            ].map((r) => (
              <tr key={r.e} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{r.e}</td>
                <td className="px-4 py-2.5 text-gray-500">{r.src}</td>
                <td className="px-4 py-2.5 text-gray-500">{r.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Error Handling</h2>
      <CodeBlock
        code={`use syntara_core::error::SyntaraError;\n\npub async fn show(\n    State(state): State<AppState>,\n    Path(id): Path<i32>,\n) -> Result<Json<User>, SyntaraError> {\n    let user = state.db.query("SELECT * FROM users WHERE id = $1")\n        .bind(id)\n        .fetch_optional().await\n        .map_err(SyntaraError::database)?\n        .ok_or(SyntaraError::not_found("User not found"))?;\n\n    Ok(Json(user))\n}`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Register Routes</h2>
      <CodeBlock
        code={`use axum::routing::{get, post, put, delete};\nuse crate::app::http::controllers::users_controller;\n\npub fn routes() -> Router<AppState> {\n    Router::new()\n        .route("/users", get(users_controller::index).post(users_controller::store))\n        .route("/users/:id", get(users_controller::show)\n            .put(users_controller::update)\n            .delete(users_controller::destroy))\n}`}
        filename="src/routes/api.rs"
        lang="rust"
      />
    </div>
  );
}
