import CodeBlock from "@/components/docs/CodeBlock";
import Tabs from "@/components/docs/Tabs";

export default function DatabasePage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Query Builder</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Build type-safe SQL queries with Syntara&apos;s fluent query builder. Chain methods for select, where, join, group, and order clauses.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Basic Queries</h2>
      <Tabs
        tabs={[
          {
            label: "Select",
            content: (
              <CodeBlock
                code={`// Fetch all\nlet users = state.db\n    .query("SELECT * FROM users")\n    .fetch_all::<User>().await?;\n\n// Fetch one\nlet user = state.db\n    .query("SELECT * FROM users WHERE id = $1")\n    .bind(1)\n    .fetch_one::<User>().await?;\n\n// Fetch optional\nlet user = state.db\n    .query("SELECT * FROM users WHERE email = $1")\n    .bind("alice@example.com")\n    .fetch_optional::<User>().await?;`}
                lang="rust"
              />
            ),
          },
          {
            label: "Insert",
            content: (
              <CodeBlock
                code={`let user = state.db\n    .query("INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *")\n    .bind("Alice")\n    .bind("alice@example.com")\n    .fetch_one::<User>().await?;`}
                lang="rust"
              />
            ),
          },
          {
            label: "Update",
            content: (
              <CodeBlock
                code={`let updated = state.db\n    .query("UPDATE users SET name = $1, updated_at = NOW() WHERE id = $2 RETURNING *")\n    .bind("Alice Smith")\n    .bind(1)\n    .fetch_one::<User>().await?;`}
                lang="rust"
              />
            ),
          },
          {
            label: "Delete",
            content: (
              <CodeBlock
                code={`state.db\n    .query("DELETE FROM users WHERE id = $1")\n    .bind(42)\n    .execute().await?;`}
                lang="rust"
              />
            ),
          },
        ]}
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Complex Queries</h2>
      <CodeBlock
        code={`// Join\nlet posts_with_authors = state.db\n    .query("\n        SELECT p.*, u.name as author_name, u.email as author_email\n        FROM posts p\n        INNER JOIN users u ON p.author_id = u.id\n        WHERE p.published = true\n        ORDER BY p.created_at DESC\n        LIMIT $1 OFFSET $2\n    ")\n    .bind(20)  // limit\n    .bind(0)   // offset\n    .fetch_all::<PostWithAuthor>().await?;\n\n// Aggregation\nlet stats = state.db\n    .query("\n        SELECT\n            COUNT(*) as total,\n            COUNT(*) FILTER (WHERE published = true) as published,\n            COUNT(*) FILTER (WHERE published = false) as drafts\n        FROM posts\n        WHERE author_id = $1\n    ")\n    .bind(user_id)\n    .fetch_one::<PostStats>().await?;`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Transactions</h2>
      <CodeBlock
        code={`let result = state.db.transaction(|tx| async move {\n    let user = tx\n        .query("INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *")\n        .bind("Alice").bind("alice@example.com")\n        .fetch_one::<User>().await?;\n\n    tx.query("INSERT INTO profiles (user_id, bio) VALUES ($1, $2)")\n        .bind(user.id).bind("Hello!")\n        .execute().await?;\n\n    Ok(user)\n}).await?;`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Pagination</h2>
      <CodeBlock
        code={`use serde::Deserialize;\n\n#[derive(Deserialize)]\npub struct PaginationParams {\n    page: Option<u32>,\n    per_page: Option<u32>,\n}\n\npub async fn index(\n    State(state): State<AppState>,\n    Query(params): Query<PaginationParams>,\n) -> impl IntoResponse {\n    let page = params.page.unwrap_or(1);\n    let per_page = params.per_page.unwrap_or(20).min(100);\n    let offset = (page - 1) * per_page;\n\n    let total: i64 = state.db\n        .query("SELECT COUNT(*) FROM posts WHERE published = true")\n        .fetch_one_scalar().await.unwrap();\n\n    let posts = state.db\n        .query("SELECT * FROM posts WHERE published = true ORDER BY created_at DESC LIMIT $1 OFFSET $2")\n        .bind(per_page as i64)\n        .bind(offset as i64)\n        .fetch_all::<Post>().await.unwrap();\n\n    Json(json!({\n        "data": posts,\n        "meta": { "total": total, "page": page, "per_page": per_page }\n    }))\n}`}
        lang="rust"
      />
    </div>
  );
}
