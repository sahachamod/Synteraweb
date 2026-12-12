import CodeBlock from "@/components/docs/CodeBlock";
import Tabs from "@/components/docs/Tabs";

export default function FirstProjectPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">First Project</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Build a complete REST API in under 5 minutes with Syntera Frame.
      </p>

      {/* Create */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4">1. Create the Project</h2>
      <Tabs
        tabs={[
          { label: "npm", content: <CodeBlock code="$ npm i -g @syntera/cli\n$ syntera new todo-api" /> },
          { label: "yarn", content: <CodeBlock code="$ yarn global add @syntera/cli\n$ syntera new todo-api" /> },
          { label: "pnpm", content: <CodeBlock code="$ pnpm add -g @syntera/cli\n$ syntera new todo-api" /> },
          { label: "bun", content: <CodeBlock code="$ bun add -g @syntera/cli\n$ syntera new todo-api" /> },
        ]}
      />

      {/* Generate Resources */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4">2. Generate a Resource</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Use the CLI to generate a complete CRUD resource with controller, service, DTOs, and tests:
      </p>
      <CodeBlock
        code={`$ cd todo-api
$ syntera generate resource todos

? What transport layer? REST API
? Generate CRUD entry points? Yes

CREATE src/todos/todos.controller.ts
CREATE src/todos/todos.controller.spec.ts
CREATE src/todos/todos.service.ts
CREATE src/todos/todos.service.spec.ts
CREATE src/todos/todos.module.ts
CREATE src/todos/dto/create-todo.dto.ts
CREATE src/todos/dto/update-todo.dto.ts
CREATE src/todos/entities/todo.entity.ts
UPDATE src/app.module.ts`}
      />

      {/* Define Entity */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4">3. Define the Entity</h2>
      <CodeBlock
        code={`export class Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
}`}
        filename="src/todos/entities/todo.entity.ts"
        lang="typescript"
      />

      {/* DTOs */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4">4. Add Validation</h2>
      <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
        Install validation packages and create DTOs:
      </p>
      <CodeBlock code="$ npm install class-validator class-transformer" />
      <CodeBlock
        code={`import { IsString, IsBoolean, IsOptional, MinLength } from 'class-validator';

export class CreateTodoDto {
  @IsString()
  @MinLength(3)
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsBoolean()
  @IsOptional()
  completed?: boolean;
}`}
        filename="src/todos/dto/create-todo.dto.ts"
        lang="typescript"
      />

      {/* Service */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4">5. Implement the Service</h2>
      <CodeBlock
        code={`import { Injectable, NotFoundException } from '@syntera/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './entities/todo.entity';

@Injectable()
export class TodosService {
  private todos: Todo[] = [];
  private idCounter = 1;

  create(dto: CreateTodoDto): Todo {
    const todo: Todo = {
      id: this.idCounter++,
      title: dto.title,
      description: dto.description ?? '',
      completed: dto.completed ?? false,
      createdAt: new Date(),
    };
    this.todos.push(todo);
    return todo;
  }

  findAll(): Todo[] {
    return this.todos;
  }

  findOne(id: number): Todo {
    const todo = this.todos.find((t) => t.id === id);
    if (!todo) throw new NotFoundException(\`Todo #\${id} not found\`);
    return todo;
  }

  update(id: number, dto: UpdateTodoDto): Todo {
    const todo = this.findOne(id);
    Object.assign(todo, dto);
    return todo;
  }

  remove(id: number): void {
    const index = this.todos.findIndex((t) => t.id === id);
    if (index === -1) throw new NotFoundException(\`Todo #\${id} not found\`);
    this.todos.splice(index, 1);
  }
}`}
        filename="src/todos/todos.service.ts"
        lang="typescript"
      />

      {/* Controller */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4">6. The Controller</h2>
      <CodeBlock
        code={`import { Controller, Get, Post, Put, Delete, Body, Param } from '@syntera/common';
import { TodosService } from './todos.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Post()
  create(@Body() dto: CreateTodoDto) {
    return this.todosService.create(dto);
  }

  @Get()
  findAll() {
    return this.todosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.todosService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() dto: UpdateTodoDto) {
    return this.todosService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.todosService.remove(id);
  }
}`}
        filename="src/todos/todos.controller.ts"
        lang="typescript"
      />

      {/* Run */}
      <h2 className="text-xl font-bold text-navy mt-10 mb-4">7. Run & Test</h2>
      <CodeBlock code="$ npm run start:dev" />
      <p className="text-[15px] text-gray-500 leading-relaxed my-4">Test the endpoints:</p>
      <CodeBlock
        code={`# Create a todo
$ curl -X POST http://localhost:3000/todos \\
  -H "Content-Type: application/json" \\
  -d '{"title": "Learn Syntera", "description": "Build awesome APIs"}'

# List all todos
$ curl http://localhost:3000/todos

# Get a specific todo
$ curl http://localhost:3000/todos/1

# Update a todo
$ curl -X PUT http://localhost:3000/todos/1 \\
  -H "Content-Type: application/json" \\
  -d '{"completed": true}'

# Delete a todo
$ curl -X DELETE http://localhost:3000/todos/1`}
      />

      <div className="mt-12 p-6 bg-gray-50 border border-gray-200 rounded-lg">
        <h3 className="text-base font-bold text-navy mb-2">What&apos;s Next?</h3>
        <ul className="space-y-2 text-sm text-gray-500">
          <li>→ <a href="/docs/features/database" className="text-brand font-semibold hover:underline">Add a database</a></li>
          <li>→ <a href="/docs/features/auth" className="text-brand font-semibold hover:underline">Add authentication</a></li>
          <li>→ <a href="/docs/features/validation" className="text-brand font-semibold hover:underline">Advanced validation</a></li>
          <li>→ <a href="/docs/deployment" className="text-brand font-semibold hover:underline">Deploy to production</a></li>
        </ul>
      </div>
    </div>
  );
}
