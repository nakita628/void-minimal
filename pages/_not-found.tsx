import type { ErrorPageProps } from "@void/react";

export default function NotFoundPage({ error }: ErrorPageProps) {
  return (
    <h1>
      {error.status} {error.message}
    </h1>
  );
}
