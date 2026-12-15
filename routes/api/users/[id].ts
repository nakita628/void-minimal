import * as v from "valibot";
import { defineHandler } from "void";
import { getUser } from "../../../src/users";

export const GET = defineHandler.withValidator({
  params: v.object({ id: v.string() }),
})((c, { params }) => {
  const user = getUser(params.id);
  if (!user) return c.json({ error: "User not found" }, 404);
  return user;
});
