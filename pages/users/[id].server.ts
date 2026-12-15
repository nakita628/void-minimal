import { defineHandler, defineHead } from "void";
import type { InferProps } from "void";
import type { PageParams } from "void/routes";
import { getUser } from "../../src/users";

export type Props = InferProps<typeof loader>;

export const loader = defineHandler((c) => {
  const { id } = c.req.param() as PageParams<"/users/[id]">;
  const user = getUser(id);
  if (!user) return c.notFound();
  return { user };
});

export const head = defineHead<Props>((_c, { user }) => ({ title: user.name }));
