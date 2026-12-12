import CodeBlock from "@/components/docs/CodeBlock";

export default function GuardsPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Guards</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Guards determine whether a request is authorized to proceed to the route handler.
      </p>
      <CodeBlock
        code={`import { Injectable, CanActivate, ExecutionContext } from '@syntera/common';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService) {}

  canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization?.split(' ')[1];
    if (!token) return false;
    return this.authService.validateToken(token);
  }
}

// Apply to a controller
@UseGuards(AuthGuard)
@Controller('admin')
export class AdminController {}

// Apply to a single route
@Get('profile')
@UseGuards(AuthGuard)
getProfile() { ... }

// Apply globally
app.useGlobalGuards(new AuthGuard());`}
        filename="auth.guard.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Role-Based Guard</h2>
      <CodeBlock
        code={`import { SetMetadata } from '@syntera/common';

export const Roles = (...roles: string[]) => SetMetadata('roles', roles);

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles) return true;
    const { user } = context.switchToHttp().getRequest();
    return requiredRoles.some((role) => user.roles?.includes(role));
  }
}

// Usage
@Post()
@Roles('admin')
@UseGuards(AuthGuard, RolesGuard)
create(@Body() dto: CreateDto) { ... }`}
        filename="roles.guard.ts"
        lang="typescript"
      />
    </div>
  );
}
