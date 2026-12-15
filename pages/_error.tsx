import type { ErrorPageProps } from "@void/react";

export default function ErrorPage({ error }: ErrorPageProps) {
  return (
    <h1>
      {error.status} {error.message}
    </h1>
  );
}
