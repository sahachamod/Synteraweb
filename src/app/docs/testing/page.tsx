import CodeBlock from "@/components/docs/CodeBlock";
import Tabs from "@/components/docs/Tabs";

export default function TestingPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Testing</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Write unit tests, integration tests, and API tests with Rust&apos;s built-in test framework. Syntara adds helpers for HTTP testing and database setup.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Generate a Test</h2>
      <CodeBlock code={`$ syntara g test users\n\nCREATE tests/users_test.rs`} />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Unit Tests</h2>
      <CodeBlock
        code={`#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn test_user_full_name() {\n        let user = User {\n            first_name: "Alice".into(),\n            last_name: "Smith".into(),\n            ..Default::default()\n        };\n        assert_eq!(user.full_name(), "Alice Smith");\n    }\n\n    #[test]\n    fn test_slug_generation() {\n        assert_eq!(slugify("Hello World!"), "hello-world");\n        assert_eq!(slugify("Rust & Axum"), "rust-axum");\n    }\n}`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">API Integration Tests</h2>
      <CodeBlock
        code={`use axum::http::StatusCode;\nuse axum_test::TestServer;\n\n#[tokio::test]\nasync fn test_create_user() {\n    let app = create_test_app().await;\n    let server = TestServer::new(app).unwrap();\n\n    let response = server\n        .post("/api/users")\n        .json(&json!({\n            "name": "Alice",\n            "email": "alice@example.com"\n        }))\n        .await;\n\n    assert_eq!(response.status_code(), StatusCode::CREATED);\n    let body: serde_json::Value = response.json();\n    assert_eq!(body["name"], "Alice");\n    assert_eq!(body["email"], "alice@example.com");\n}\n\n#[tokio::test]\nasync fn test_list_users() {\n    let app = create_test_app().await;\n    let server = TestServer::new(app).unwrap();\n\n    let response = server.get("/api/users").await;\n    assert_eq!(response.status_code(), StatusCode::OK);\n\n    let users: Vec<serde_json::Value> = response.json();\n    assert!(!users.is_empty());\n}\n\n#[tokio::test]\nasync fn test_not_found() {\n    let app = create_test_app().await;\n    let server = TestServer::new(app).unwrap();\n\n    let response = server.get("/api/users/99999").await;\n    assert_eq!(response.status_code(), StatusCode::NOT_FOUND);\n}`}
        filename="tests/users_test.rs"
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Running Tests</h2>
      <Tabs
        tabs={[
          { label: "All Tests", content: <CodeBlock code={`$ syntara test\n\nrunning 12 tests\ntest test_create_user ... ok\ntest test_list_users ... ok\ntest test_not_found ... ok\n...\ntest result: ok. 12 passed; 0 failed`} /> },
          { label: "Filtered", content: <CodeBlock code={`$ syntara test --filter users\n\nrunning 3 tests\ntest test_create_user ... ok\ntest test_list_users ... ok\ntest test_not_found ... ok`} /> },
          { label: "Watch Mode", content: <CodeBlock code="$ syntara test --watch" /> },
          { label: "Coverage", content: <CodeBlock code={`$ syntara test --coverage\n\nCoverage: 87.3%\n  src/app/http/controllers/users_controller.rs: 92%\n  src/app/services/users_service.rs: 85%\n  src/app/models/user.rs: 78%`} /> },
        ]}
      />
    </div>
  );
}
