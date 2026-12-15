import { defineHandler } from "void";

const users: Record<string, { id: string; name: string }> = {
  "1": { id: "1", name: "Ada" },
  "2": { id: "2", name: "Grace" },
};

export const GET = defineHandler((c) => {
  const user = users[c.req.param("id")];
  if (!user) return c.json({ error: "User not found" }, 404);
  return user;
});
