import type { Props } from "./[id].server";

export default function UserPage({ id, name }: Props) {
  return (
    <h1>
      {id}: {name}
    </h1>
  );
}
