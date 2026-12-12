import CodeBlock from "@/components/docs/CodeBlock";

export default function MicroservicesPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">ORM &amp; Database</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Syntara supports 100+ databases across 9 categories with auto-configuration, connection pooling, and a unified query interface.
      </p>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Supported Databases (100+)</h2>

      {[
        { cat: "Relational", dbs: "PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle, CockroachDB, TiDB, YugabyteDB, Vitess, PlanetScale, Neon, Supabase, AlloyDB, Aurora" },
        { cat: "NoSQL / Document", dbs: "MongoDB, CouchDB, ArangoDB, RavenDB, Couchbase, DynamoDB, Firestore, Cosmos DB, FaunaDB, SurrealDB, RethinkDB, OrientDB" },
        { cat: "Key-Value", dbs: "Redis, Memcached, Valkey, DragonflyDB, KeyDB, etcd, FoundationDB, Badger, RocksDB, LevelDB, LMDB, BoltDB, TiKV" },
        { cat: "Graph", dbs: "Neo4j, ArangoDB Graph, JanusGraph, Amazon Neptune, TigerGraph, Dgraph, Nebula Graph, HugeGraph" },
        { cat: "Time-Series", dbs: "InfluxDB, TimescaleDB, QuestDB, TDengine, Apache IoTDB, VictoriaMetrics, Prometheus, Graphite, OpenTSDB" },
        { cat: "Search & Analytics", dbs: "Elasticsearch, OpenSearch, Apache Solr, Meilisearch, Typesense, Zinc, Manticore, Quickwit, Tantivy, ClickHouse, Apache Druid, Apache Pinot, StarRocks, DuckDB" },
        { cat: "Cloud-Managed", dbs: "AWS RDS, Aurora, DynamoDB, ElastiCache, Neptune, Timestream, Google Cloud SQL, Spanner, Bigtable, Firestore, Azure SQL, Cosmos DB, Cache for Redis" },
        { cat: "Embedded", dbs: "SQLite, RocksDB, LevelDB, LMDB, BoltDB, Badger, Sled, ReDB, DuckDB (embedded), Polars" },
        { cat: "Legacy / Mainframe", dbs: "IBM DB2, Informix, Sybase ASE, Teradata, Greenplum, Netezza" },
      ].map((c) => (
        <div key={c.cat} className="mb-6">
          <h3 className="text-base font-bold text-navy mb-2">{c.cat}</h3>
          <p className="text-[13px] text-gray-500 leading-relaxed">{c.dbs}</p>
        </div>
      ))}

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Configuration</h2>
      <CodeBlock
        code={`# syntara.toml\n[database]\ntype = "postgres"\ndriver = "postgres"\nhost = "127.0.0.1"\nport = 5432\nname = "my_app"\npool_size = 10`}
        filename="syntara.toml"
        lang="toml"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Basic Queries</h2>
      <CodeBlock
        code={`use syntara_core::prelude::*;\n\npub async fn index(State(state): State<AppState>) -> impl IntoResponse {\n    // Select all\n    let users: Vec<User> = state.db\n        .query("SELECT * FROM users WHERE active = $1 ORDER BY name")\n        .bind(true)\n        .fetch_all().await.unwrap();\n\n    // Select one\n    let user: Option<User> = state.db\n        .query("SELECT * FROM users WHERE id = $1")\n        .bind(42)\n        .fetch_optional().await.unwrap();\n\n    // Insert\n    let new_user: User = state.db\n        .query("INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *")\n        .bind("Alice")\n        .bind("alice@example.com")\n        .fetch_one().await.unwrap();\n\n    // Execute (no return)\n    state.db\n        .query("DELETE FROM sessions WHERE expired_at < NOW()")\n        .execute().await.unwrap();\n\n    Json(users)\n}`}
        lang="rust"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Database CLI</h2>
      <CodeBlock code={`$ syntara db create        # Create the database\n$ syntara db migrate       # Run pending migrations\n$ syntara db rollback      # Rollback last batch\n$ syntara db reset          # Drop all + re-migrate\n$ syntara db refresh        # Reset + re-seed\n$ syntara db seed           # Run seeders\n$ syntara db status         # Show migration status\n$ syntara db drop --force   # Drop the database`} />
    </div>
  );
}
