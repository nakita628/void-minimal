import type { Props } from "./[id].server";

export default function UserPage({ user }: Props) {
  return (
    <h1>
      User {user.id}: {user.name}
    </h1>
  );
}
