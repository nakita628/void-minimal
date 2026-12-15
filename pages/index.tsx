import type { Props } from "./index.server";

export default function HomePage({ message }: Props) {
  return <h1>{message}</h1>;
}
