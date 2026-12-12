import CodeBlock from "@/components/docs/CodeBlock";
import Tabs from "@/components/docs/Tabs";

export default function FirstProjectPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">First Project</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Build a complete REST API in Rust in under 5 minutes with Syntara.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">1. Create the Project</h2>
      <Tabs
        tabs={[
          { label: "Interactive", content: <CodeBlock code={`$ syntara new todo-api\n\n✨ Creating new Syntara project: todo-api\n\n? Select database category: Relational (SQL)\n? Select Relational (SQL) database: PostgreSQL [Recommended]\n? Select cryptography category: POST-QUANTUM\n? Select POST-QUANTUM algorithm: ML-KEM-1024 + ML-DSA-87 [Recommended]\n? Select infrastructure category: Containerization\n? Select Containerization mode: Docker Only\n? Select styling category: Utility-First\n? Select Utility-First framework: Tailwind CSS [Recommended]\n\n████████████████████████████████████████ 100%\n\n✅ Project todo-api created successfully!`} /> },
          { label: "Defaults", content: <CodeBlock code="$ syntara new todo-api --defaults" /> },
        ]}
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">2. Generate a Resource</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Generate a full CRUD resource — controller, model, service, DTO, migration, and test (6 files):
      </p>
      <CodeBlock
        code={`$ cd todo-api\n$ syntara generate resource todos --api\n\n⚡ Generating resource: Todos\n\nCREATE src/app/http/controllers/todos.rs\nCREATE src/app/models/todos.rs\nCREATE src/app/services/todos.rs\nCREATE src/app/http/requests/todos.rs\nCREATE database/migrations/..._create_todos_table.rs\nCREATE tests/unit/todos.rs\n\n✅ Resource Todos generated successfully!\n\n  → Next steps:\n  1. Add routes in src/routes/api.rs\n  2. Register model in src/app/models/mod.rs\n  3. Run: syntara db migrate`}
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">3. Define the Model</h2>
      <CodeBlock
        code={`use serde::{Deserialize, Serialize};\nuse chrono::NaiveDateTime;\n\n#[derive(Debug, Serialize, Deserialize, Clone)]\npub struct Todo {\n    pub id: i32,\n    pub title: String,\n    pub description: Option<String>,\n    pub completed: bool,\n    pub created_at: NaiveDateTime,\n    pub updated_at: NaiveDateTime,\n}`}
        filename="src/app/models/todo.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">4. Create the DTO</h2>
      <CodeBlock
        code={`use serde::Deserialize;\nuse syntara_core::validation::Validate;\n\n#[derive(Debug, Deserialize, Validate)]\npub struct CreateTodoDto {\n    #[validate(min_length = 3)]\n    pub title: String,\n    pub description: Option<String>,\n    pub completed: Option<bool>,\n}`}
        filename="src/app/http/requests/create_todo_dto.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">5. Write the Controller</h2>
      <CodeBlock
        code={`use syntara_core::prelude::*;\nuse crate::app::models::todo::Todo;\nuse crate::app::http::requests::create_todo_dto::CreateTodoDto;\n\npub async fn index(State(state): State<AppState>) -> impl IntoResponse {\n    let todos = state.db.query("SELECT * FROM todos").await.unwrap();\n    Json(todos)\n}\n\npub async fn store(\n    State(state): State<AppState>,\n    Json(dto): Json<CreateTodoDto>,\n) -> impl IntoResponse {\n    let todo = state.db.query(\n        "INSERT INTO todos (title, description, completed) VALUES ($1, $2, $3) RETURNING *",\n    ).bind(&dto.title).bind(&dto.description).bind(dto.completed.unwrap_or(false))\n    .fetch_one().await.unwrap();\n\n    (StatusCode::CREATED, Json(todo))\n}\n\npub async fn show(\n    State(state): State<AppState>,\n    Path(id): Path<i32>,\n) -> impl IntoResponse {\n    match state.db.query("SELECT * FROM todos WHERE id = $1").bind(id).fetch_optional().await.unwrap() {\n        Some(todo) => Json(json!(todo)).into_response(),\n        None => StatusCode::NOT_FOUND.into_response(),\n    }\n}\n\npub async fn destroy(\n    State(state): State<AppState>,\n    Path(id): Path<i32>,\n) -> impl IntoResponse {\n    state.db.query("DELETE FROM todos WHERE id = $1").bind(id).execute().await.unwrap();\n    StatusCode::NO_CONTENT\n}`}
        filename="src/app/http/controllers/todos_controller.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">6. Register Routes</h2>
      <CodeBlock
        code={`use axum::routing::{get, post, delete};\nuse axum::Router;\nuse crate::app::http::controllers::todos_controller;\n\npub fn routes() -> Router<AppState> {\n    Router::new()\n        .route("/todos", get(todos_controller::index).post(todos_controller::store))\n        .route("/todos/:id", get(todos_controller::show).delete(todos_controller::destroy))\n}`}
        filename="src/routes/api.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">7. Run Migrations & Serve</h2>
      <CodeBlock code={`$ syntara db migrate\n\n[Syntara] Running migrations...\n✓ 2024_01_15_create_todos_table\n\n$ syntara serve\n\n[Syntara] Server running on http://127.0.0.1:3000\n[Syntara] Hot reload enabled ✓`} />
      <p className="text-[15px] text-gray-500 leading-relaxed my-4">Test the endpoints:</p>
      <CodeBlock
        code={`# Create a todo\n$ curl -X POST http://127.0.0.1:3000/api/todos \\\n  -H "Content-Type: application/json" \\\n  -d '{"title": "Learn Syntara", "description": "Build Rust APIs"}'\n\n# List all todos\n$ curl http://127.0.0.1:3000/api/todos\n\n# Get a specific todo\n$ curl http://127.0.0.1:3000/api/todos/1\n\n# Delete a todo\n$ curl -X DELETE http://127.0.0.1:3000/api/todos/1`}
      />

      <div className="mt-12 p-6 bg-gray-50 border border-gray-200 rounded-lg">
        <h3 className="text-base font-bold text-navy mb-2">What&apos;s Next?</h3>
        <ul className="space-y-2 text-sm text-gray-500">
          <li>→ <a href="/docs/features/microservices" className="text-brand font-semibold hover:underline">ORM &amp; Database</a> — 100+ databases with auto-configuration</li>
          <li>→ <a href="/docs/features/di" className="text-brand font-semibold hover:underline">Post-Quantum Crypto</a> — ML-KEM, ML-DSA, hybrid modes</li>
          <li>→ <a href="/docs/guards" className="text-brand font-semibold hover:underline">Authentication Guards</a> — JWT, RBAC, session auth</li>
          <li>→ <a href="/docs/deployment" className="text-brand font-semibold hover:underline">Deploy to production</a> — Docker, Terraform, Ansible</li>
        </ul>
      </div>
    </div>
  );
}
