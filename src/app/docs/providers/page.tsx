import CodeBlock from "@/components/docs/CodeBlock";

export default function ProvidersPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Services</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Services contain business logic and keep controllers thin. Generate them with <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">syntara g service</code>.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Generate a Service</h2>
      <CodeBlock code={`$ syntara g service users\n\nCREATE src/app/services/users_service.rs`} />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Service Implementation</h2>
      <CodeBlock
        code={`use crate::app::models::user::User;\nuse crate::app::http::requests::create_user_dto::CreateUserDto;\nuse syntara_core::error::SyntaraError;\n\npub struct UsersService;\n\nimpl UsersService {\n    pub async fn all(db: &Database) -> Result<Vec<User>, SyntaraError> {\n        db.query("SELECT * FROM users ORDER BY created_at DESC")\n            .fetch_all().await\n            .map_err(SyntaraError::database)\n    }\n\n    pub async fn find(db: &Database, id: i32) -> Result<Option<User>, SyntaraError> {\n        db.query("SELECT * FROM users WHERE id = $1")\n            .bind(id)\n            .fetch_optional().await\n            .map_err(SyntaraError::database)\n    }\n\n    pub async fn create(db: &Database, dto: CreateUserDto) -> Result<User, SyntaraError> {\n        db.query(\n            "INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING *"\n        )\n        .bind(&dto.name)\n        .bind(&dto.email)\n        .bind(&hash_password(&dto.password)?)\n        .fetch_one().await\n        .map_err(SyntaraError::database)\n    }\n\n    pub async fn delete(db: &Database, id: i32) -> Result<(), SyntaraError> {\n        db.query("DELETE FROM users WHERE id = $1")\n            .bind(id)\n            .execute().await\n            .map_err(SyntaraError::database)?;\n        Ok(())\n    }\n}`}
        filename="src/app/services/users_service.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Using Services in Controllers</h2>
      <CodeBlock
        code={`use crate::app::services::users_service::UsersService;\n\npub async fn index(State(state): State<AppState>) -> Result<Json<Vec<User>>, SyntaraError> {\n    let users = UsersService::all(&state.db).await?;\n    Ok(Json(users))\n}\n\npub async fn store(\n    State(state): State<AppState>,\n    Json(dto): Json<CreateUserDto>,\n) -> Result<impl IntoResponse, SyntaraError> {\n    let user = UsersService::create(&state.db, dto).await?;\n    Ok((StatusCode::CREATED, Json(user)))\n}`}
        filename="src/app/http/controllers/users_controller.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Project Structure</h2>
      <CodeBlock
        code={`src/app/services/\n├── users_service.rs\n├── auth_service.rs\n├── email_service.rs\n├── payment_service.rs\n└── mod.rs`}
      />
      <p className="text-[15px] text-gray-500 leading-relaxed mt-4">
        Each service is a struct with associated methods. Controllers call service methods to execute business logic,
        keeping HTTP concerns separated from domain logic.
      </p>
    </div>
  );
}
