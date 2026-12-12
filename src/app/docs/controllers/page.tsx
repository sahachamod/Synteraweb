import CodeBlock from "@/components/docs/CodeBlock";

export default function ControllersPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Controllers</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Controllers handle incoming HTTP requests, delegate work to services, and return responses.
      </p>

      <CodeBlock
        code={`import {
  Controller, Get, Post, Put, Delete,
  Body, Param, Query, Headers, Res, HttpCode, HttpStatus,
} from '@syntera/common';
import { Response } from 'express';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  findAll(@Query('page') page = 1, @Query('limit') limit = 10) {
    return this.usersService.findAll({ page, limit });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }

  @Get(':id/export')
  async export(@Param('id') id: string, @Res() res: Response) {
    const data = await this.usersService.export(id);
    res.setHeader('Content-Type', 'text/csv');
    res.send(data);
  }
}`}
        filename="users.controller.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Route Decorators</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 font-semibold text-navy">Decorator</th>
              <th className="text-left px-4 py-3 font-semibold text-navy">HTTP Method</th>
            </tr>
          </thead>
          <tbody className="text-[13px]">
            {[
              ["@Get()", "GET"], ["@Post()", "POST"], ["@Put()", "PUT"],
              ["@Delete()", "DELETE"], ["@Patch()", "PATCH"], ["@Options()", "OPTIONS"],
              ["@Head()", "HEAD"], ["@All()", "All methods"],
            ].map(([d, m]) => (
              <tr key={d} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{d}</td>
                <td className="px-4 py-2.5 text-gray-500">{m}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Parameter Decorators</h2>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 font-semibold text-navy">Decorator</th>
              <th className="text-left px-4 py-3 font-semibold text-navy">Source</th>
            </tr>
          </thead>
          <tbody className="text-[13px]">
            {[
              ["@Body(key?)", "req.body / req.body[key]"],
              ["@Param(key?)", "req.params / req.params[key]"],
              ["@Query(key?)", "req.query / req.query[key]"],
              ["@Headers(key?)", "req.headers / req.headers[key]"],
              ["@Ip()", "req.ip"],
              ["@Req()", "Full request object"],
              ["@Res()", "Full response object"],
              ["@Session()", "req.session"],
            ].map(([d, s]) => (
              <tr key={d} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-2.5 font-mono text-brand">{d}</td>
                <td className="px-4 py-2.5 text-gray-500 font-mono">{s}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
