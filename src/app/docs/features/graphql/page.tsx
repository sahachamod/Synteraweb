import CodeBlock from "@/components/docs/CodeBlock";
import Tabs from "@/components/docs/Tabs";

export default function GraphQLPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">GraphQL</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        First-class GraphQL support with code-first and schema-first approaches.
      </p>

      <CodeBlock code="$ syntera add @syntera/graphql" />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Setup</h2>
      <Tabs
        tabs={[
          {
            label: "Code First",
            content: (
              <CodeBlock
                code={`import { Module } from '@syntera/common';
import { GraphQLModule } from '@syntera/graphql';

@Module({
  imports: [
    GraphQLModule.forRoot({
      autoSchemaFile: true,
      playground: true,
      sortSchema: true,
    }),
  ],
})`}
                filename="app.module.ts"
                lang="typescript"
              />
            ),
          },
          {
            label: "Schema First",
            content: (
              <CodeBlock
                code={`GraphQLModule.forRoot({
  typePaths: ['./**/*.graphql'],
  definitions: {
    path: join(process.cwd(), 'src/graphql.ts'),
  },
})`}
                lang="typescript"
              />
            ),
          },
        ]}
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Resolvers</h2>
      <CodeBlock
        code={`import { Resolver, Query, Mutation, Args } from '@syntera/graphql';

@Resolver(() => User)
export class UsersResolver {
  constructor(private usersService: UsersService) {}

  @Query(() => [User])
  users() {
    return this.usersService.findAll();
  }

  @Query(() => User)
  user(@Args('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Mutation(() => User)
  createUser(@Args('input') input: CreateUserInput) {
    return this.usersService.create(input);
  }
}`}
        filename="users.resolver.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Object Types</h2>
      <CodeBlock
        code={`import { ObjectType, Field, ID } from '@syntera/graphql';

@ObjectType()
export class User {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field()
  email: string;

  @Field(() => [Post])
  posts: Post[];
}`}
        filename="user.model.ts"
        lang="typescript"
      />
    </div>
  );
}
