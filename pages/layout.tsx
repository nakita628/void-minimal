import { Link } from "@void/react";
import type { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <nav style={{ display: "flex", gap: "1rem" }}>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/users/1">User 1</Link>
      </nav>
      <main>{children}</main>
    </>
  );
}
