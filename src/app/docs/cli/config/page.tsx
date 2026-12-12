import CodeBlock from "@/components/docs/CodeBlock";

export default function CLIConfigPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">CLI Configuration</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Configure the Syntera CLI behavior via <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">syntera-cli.json</code>.
      </p>

      <CodeBlock
        code={`{
  "$schema": "https://json.schemastore.org/syntera-cli",
  "collection": "@syntera/schematics",
  "sourceRoot": "src",
  "entryFile": "main",
  "compilerOptions": {
    "deleteOutDir": true,
    "webpack": false,
    "tsConfigPath": "tsconfig.build.json",
    "builder": "tsc",
    "assets": ["**/*.graphql"],
    "watchAssets": true
  },
  "generateOptions": {
    "spec": true,
    "flat": false
  },
  "monorepo": false,
  "projects": {}
}`}
        filename="syntera-cli.json"
        lang="json"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Configuration Options</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 font-semibold text-navy">Property</th>
              <th className="text-left px-4 py-3 font-semibold text-navy">Type</th>
              <th className="text-left px-4 py-3 font-semibold text-navy">Description</th>
            </tr>
          </thead>
          <tbody className="text-[13px]">
            {[
              { prop: "collection", type: "string", desc: "Schematics collection to use for generate commands" },
              { prop: "sourceRoot", type: "string", desc: "Root of source files (default: src)" },
              { prop: "entryFile", type: "string", desc: "Entry file without extension (default: main)" },
              { prop: "compilerOptions.builder", type: "\"tsc\" | \"swc\" | \"webpack\"", desc: "Build tool to use" },
              { prop: "compilerOptions.deleteOutDir", type: "boolean", desc: "Clean output before building" },
              { prop: "compilerOptions.assets", type: "string[]", desc: "Non-TS files to copy to dist" },
              { prop: "compilerOptions.watchAssets", type: "boolean", desc: "Watch asset files for changes" },
              { prop: "generateOptions.spec", type: "boolean", desc: "Generate spec files by default" },
              { prop: "generateOptions.flat", type: "boolean", desc: "Skip creating sub-folders" },
              { prop: "monorepo", type: "boolean", desc: "Enable monorepo mode" },
              { prop: "projects", type: "object", desc: "Projects in monorepo mode" },
            ].map((o) => (
              <tr key={o.prop} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{o.prop}</td>
                <td className="px-4 py-2.5 font-mono text-gray-400">{o.type}</td>
                <td className="px-4 py-2.5 text-gray-500">{o.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Monorepo Configuration</h2>
      <CodeBlock
        code={`{
  "monorepo": true,
  "projects": {
    "api-gateway": {
      "type": "application",
      "root": "apps/api-gateway",
      "entryFile": "main",
      "sourceRoot": "apps/api-gateway/src",
      "compilerOptions": {
        "tsConfigPath": "apps/api-gateway/tsconfig.app.json"
      }
    },
    "shared-lib": {
      "type": "library",
      "root": "libs/shared",
      "entryFile": "index",
      "sourceRoot": "libs/shared/src"
    }
  }
}`}
        filename="syntera-cli.json"
        lang="json"
      />
    </div>
  );
}
