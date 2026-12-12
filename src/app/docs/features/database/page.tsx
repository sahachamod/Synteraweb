import CodeBlock from "@/components/docs/CodeBlock";
import Tabs from "@/components/docs/Tabs";

export default function DatabasePage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Database</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Syntera integrates with TypeORM, Prisma, Mongoose, and other ORMs out of the box.
      </p>

      <Tabs
        tabs={[
          {
            label: "TypeORM",
            content: (
              <div>
                <CodeBlock code="$ npm install @syntera/typeorm typeorm pg" />
                <CodeBlock
                  code={`import { Module } from '@syntera/common';
import { TypeOrmModule } from '@syntera/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'password',
      database: 'mydb',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // Disable in production
    }),
  ],
})`}
                  filename="app.module.ts"
                  lang="typescript"
                />
              </div>
            ),
          },
          {
            label: "Prisma",
            content: (
              <div>
                <CodeBlock code="$ npm install prisma @prisma/client\n$ npx prisma init" />
                <CodeBlock
                  code={`import { Injectable, OnModuleInit, OnModuleDestroy } from '@syntera/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}`}
                  filename="prisma.service.ts"
                  lang="typescript"
                />
              </div>
            ),
          },
          {
            label: "Mongoose",
            content: (
              <div>
                <CodeBlock code="$ npm install @syntera/mongoose mongoose" />
                <CodeBlock
                  code={`import { MongooseModule } from '@syntera/mongoose';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost/mydb'),
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
    ]),
  ],
})`}
                  filename="app.module.ts"
                  lang="typescript"
                />
              </div>
            ),
          },
        ]}
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Entity Example (TypeORM)</h2>
      <CodeBlock
        code={`import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  name: string;

  @Column({ select: false })
  password: string;

  @CreateDateColumn()
  createdAt: Date;
}`}
        filename="user.entity.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Repository Pattern</h2>
      <CodeBlock
        code={`import { InjectRepository } from '@syntera/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepo: Repository<User>,
  ) {}

  findAll() {
    return this.usersRepo.find();
  }

  findOne(id: string) {
    return this.usersRepo.findOneBy({ id });
  }

  create(dto: CreateUserDto) {
    const user = this.usersRepo.create(dto);
    return this.usersRepo.save(user);
  }
}`}
        filename="users.service.ts"
        lang="typescript"
      />
    </div>
  );
}
