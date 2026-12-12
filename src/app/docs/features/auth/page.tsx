import CodeBlock from "@/components/docs/CodeBlock";

export default function AuthPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Authentication</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Implement JWT, Passport strategies, session-based auth, and role-based access control.
      </p>

      <CodeBlock code="$ npm install @syntera/jwt @syntera/passport passport passport-jwt passport-local" />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">JWT Authentication</h2>
      <CodeBlock
        code={`import { Module } from '@syntera/common';
import { JwtModule } from '@syntera/jwt';
import { PassportModule } from '@syntera/passport';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '1h' },
    }),
  ],
  providers: [AuthService, JwtStrategy, LocalStrategy],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}`}
        filename="auth.module.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Auth Service</h2>
      <CodeBlock
        code={`@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (user && await bcrypt.compare(password, user.password)) {
      const { password: _, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: User) {
    const payload = { sub: user.id, email: user.email, roles: user.roles };
    return {
      access_token: this.jwtService.sign(payload),
      user,
    };
  }
}`}
        filename="auth.service.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">JWT Strategy</h2>
      <CodeBlock
        code={`import { PassportStrategy } from '@syntera/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET,
    });
  }

  async validate(payload: any) {
    return { id: payload.sub, email: payload.email, roles: payload.roles };
  }
}

// Protect routes
@Get('profile')
@UseGuards(JwtAuthGuard)
getProfile(@Request() req) {
  return req.user;
}`}
        filename="jwt.strategy.ts"
        lang="typescript"
      />
    </div>
  );
}
