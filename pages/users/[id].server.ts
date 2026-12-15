import { defineHandler } from "void";
import type { InferProps } from "void";
import { fetch, FetchError } from "void/client";

export type Props = InferProps<typeof loader>;

export const loader = defineHandler(async (c) => {
  try {
    const user = await fetch("/api/users/[id]", {
      params: { id: c.req.param("id") },
    });
    return { user };
  } catch (e) {
    if (e instanceof FetchError && e.status === 404) return c.notFound();
    throw e;
  }
});
