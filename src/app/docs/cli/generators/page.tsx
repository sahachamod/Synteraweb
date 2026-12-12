import CodeBlock from "@/components/docs/CodeBlock";

const schematics = [
  {
    name: "resource",
    alias: "res",
    desc: "Generate a complete CRUD resource (module + controller + service + DTOs + entity)",
    example: `$ syntera g res users

? What transport layer? REST API
? Generate CRUD entry points? Yes

CREATE src/users/users.controller.ts
CREATE src/users/users.controller.spec.ts
CREATE src/users/users.service.ts
CREATE src/users/users.service.spec.ts
CREATE src/users/users.module.ts
CREATE src/users/dto/create-user.dto.ts
CREATE src/users/dto/update-user.dto.ts
CREATE src/users/entities/user.entity.ts
UPDATE src/app.module.ts`,
  },
  {
    name: "module",
    alias: "mo",
    desc: "Generate a module file",
    example: `$ syntera g mo auth

CREATE src/auth/auth.module.ts
UPDATE src/app.module.ts`,
  },
  {
    name: "controller",
    alias: "co",
    desc: "Generate a controller file with spec",
    example: `$ syntera g co auth

CREATE src/auth/auth.controller.ts
CREATE src/auth/auth.controller.spec.ts`,
  },
  {
    name: "service",
    alias: "s",
    desc: "Generate a service (provider) file with spec",
    example: `$ syntera g s auth

CREATE src/auth/auth.service.ts
CREATE src/auth/auth.service.spec.ts`,
  },
  {
    name: "guard",
    alias: "gu",
    desc: "Generate a guard",
    example: `$ syntera g gu roles

CREATE src/roles/roles.guard.ts
CREATE src/roles/roles.guard.spec.ts`,
  },
  {
    name: "interceptor",
    alias: "itc",
    desc: "Generate an interceptor",
    example: `$ syntera g itc transform

CREATE src/transform/transform.interceptor.ts`,
  },
  {
    name: "pipe",
    alias: "pi",
    desc: "Generate a pipe",
    example: `$ syntera g pi parse-int

CREATE src/parse-int/parse-int.pipe.ts`,
  },
  {
    name: "filter",
    alias: "f",
    desc: "Generate an exception filter",
    example: `$ syntera g f all-exceptions

CREATE src/all-exceptions/all-exceptions.filter.ts`,
  },
  {
    name: "middleware",
    alias: "mi",
    desc: "Generate a middleware",
    example: `$ syntera g mi logger

CREATE src/logger/logger.middleware.ts`,
  },
  {
    name: "gateway",
    alias: "ga",
    desc: "Generate a WebSocket gateway",
    example: `$ syntera g ga events

CREATE src/events/events.gateway.ts
CREATE src/events/events.gateway.spec.ts`,
  },
  {
    name: "decorator",
    alias: "d",
    desc: "Generate a custom decorator",
    example: `$ syntera g d current-user

CREATE src/current-user/current-user.decorator.ts`,
  },
];

export default function GeneratorsPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Generators</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        The <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">syntera generate</code> command scaffolds code structures to accelerate development.
      </p>

      <CodeBlock code="$ syntera generate <schematic> <name> [options]" />

      {schematics.map((s) => (
        <div key={s.name} className="mt-10">
          <h2 className="text-xl font-bold text-navy mb-2">
            {s.name}{" "}
            <span className="text-sm font-mono text-gray-400">({s.alias})</span>
          </h2>
          <p className="text-[15px] text-gray-500 mb-3">{s.desc}</p>
          <CodeBlock code={s.example} />
        </div>
      ))}
    </div>
  );
}
