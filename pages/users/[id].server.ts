import { defineHandler } from "void";
import type { InferProps } from "void";
import { fetch } from "void/client";

export type Props = InferProps<typeof loader>;

export const loader = defineHandler((c) =>
  fetch("/api/users/[id]", { params: { id: c.req.param("id") } }),
);
