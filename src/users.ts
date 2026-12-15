export type User = { id: string; name: string };

const users: Record<string, User> = {
  "1": { id: "1", name: "Ada" },
  "2": { id: "2", name: "Grace" },
};

export function getUser(id: string): User | undefined {
  return users[id];
}
