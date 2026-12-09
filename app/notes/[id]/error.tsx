"use client";
export default function ErrorPage({ error }: { error: Error }) {
  return (
    <main>
      <p role="alert">Could not fetch note details. {error.message}</p>
    </main>
  );
}
