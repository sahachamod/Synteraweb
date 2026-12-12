import CodeBlock from "@/components/docs/CodeBlock";

export default function InterceptorsPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Models</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Models represent database tables as Rust structs. Syntara uses derive macros for serialization, validation, and database mapping.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Generate a Model</h2>
      <CodeBlock code={`$ syntara g model post --migration\n\nCREATE src/app/models/post.rs\nCREATE database/migrations/2024_01_15_create_posts_table.rs`} />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Basic Model</h2>
      <CodeBlock
        code={`use serde::{Deserialize, Serialize};\nuse chrono::NaiveDateTime;\n\n#[derive(Debug, Serialize, Deserialize, Clone)]\npub struct Post {\n    pub id: i32,\n    pub title: String,\n    pub body: String,\n    pub slug: String,\n    pub published: bool,\n    pub author_id: i32,\n    pub created_at: NaiveDateTime,\n    pub updated_at: NaiveDateTime,\n}`}
        filename="src/app/models/post.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Model with Relationships</h2>
      <CodeBlock
        code={`#[derive(Debug, Serialize, Deserialize, Clone)]\npub struct User {\n    pub id: i32,\n    pub name: String,\n    pub email: String,\n    pub password_hash: String,\n    pub role: String,\n    pub created_at: NaiveDateTime,\n    pub updated_at: NaiveDateTime,\n}\n\nimpl User {\n    pub async fn posts(&self, db: &Database) -> Result<Vec<Post>, SyntaraError> {\n        db.query("SELECT * FROM posts WHERE author_id = $1 ORDER BY created_at DESC")\n            .bind(self.id)\n            .fetch_all().await\n            .map_err(SyntaraError::database)\n    }\n\n    pub async fn find_by_email(db: &Database, email: &str) -> Result<Option<Self>, SyntaraError> {\n        db.query("SELECT * FROM users WHERE email = $1")\n            .bind(email)\n            .fetch_optional().await\n            .map_err(SyntaraError::database)\n    }\n}`}
        filename="src/app/models/user.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">DTOs (Request Validation)</h2>
      <CodeBlock
        code={`use serde::Deserialize;\nuse syntara_core::validation::Validate;\n\n#[derive(Debug, Deserialize, Validate)]\npub struct CreatePostDto {\n    #[validate(min_length = 3, max_length = 200)]\n    pub title: String,\n\n    #[validate(min_length = 10)]\n    pub body: String,\n\n    pub published: Option<bool>,\n}`}
        filename="src/app/http/requests/create_post_dto.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Corresponding Migration</h2>
      <CodeBlock
        code={`pub async fn up(db: &Database) {\n    db.execute("\n        CREATE TABLE posts (\n            id SERIAL PRIMARY KEY,\n            title VARCHAR(200) NOT NULL,\n            body TEXT NOT NULL,\n            slug VARCHAR(200) NOT NULL UNIQUE,\n            published BOOLEAN DEFAULT false,\n            author_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,\n            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n        )\n    ").await.unwrap();\n}\n\npub async fn down(db: &Database) {\n    db.execute("DROP TABLE IF EXISTS posts").await.unwrap();\n}`}
        filename="database/migrations/2024_01_15_create_posts_table.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Project Structure</h2>
      <CodeBlock
        code={`src/app/models/\n├── mod.rs\n├── user.rs\n├── post.rs\n├── comment.rs\n└── category.rs\n\nsrc/app/http/requests/\n├── mod.rs\n├── create_user_dto.rs\n├── create_post_dto.rs\n└── update_post_dto.rs`}
      />
    </div>
  );
}
