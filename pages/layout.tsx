import { Link } from "@void/react";
import type { ReactNode } from "react";
import { routeUrl } from "void/routes";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <nav style={{ display: "flex", gap: "1rem" }}>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href={routeUrl("/users/[id]", { params: { id: "1" } })}>User 1</Link>
        <Link href={routeUrl("/users/[id]", { params: { id: "2" } })}>User 2</Link>
      </nav>
      <main>{children}</main>
    </>
  );
}
