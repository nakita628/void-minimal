import type { Props } from "./[id].server";

export default function UserPage({ user }: Props) {
  return (
    <h1>
      {user.id}: {user.name}
    </h1>
  );
}
