import { defineHandler } from "void";

export const GET = defineHandler((c) => {
  const id = c.req.param("id");
  return { id, name: `User ${id}` };
});
