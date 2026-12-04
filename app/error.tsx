"use client";

import { useEffect } from "react";

type AppErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function Error({ error, retry }: AppErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="container">
      <section className="status" role="alert">
        <h1>Something went wrong</h1>
        <p>ShipYard could not load this page. Please try again.</p>
        <button onClick={retry}>Try again</button>
      </section>
    </main>
  );
}
