"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { httpBatchLink } from "@trpc/client";
import React, { useEffect, useRef, useState } from "react";
import { trpc } from "@/lib/trpc/client";

import { SessionProvider, useSession } from "next-auth/react";

function SessionReplacementWatcher() {
  const { status } = useSession();
  const wasAuthenticated = useRef(false);

  useEffect(() => {
    if (status === "authenticated") {
      wasAuthenticated.current = true;
      return;
    }

    if (status === "unauthenticated" && wasAuthenticated.current && window.location.pathname !== "/login") {
      window.localStorage.removeItem("isLoggedIn");
      window.localStorage.removeItem("userEmail");
      window.location.replace("/login?reason=session-replaced");
    }
  }, [status]);

  return null;
}

function getBaseUrl() {
  if (typeof window !== "undefined") return ""; // browser should use relative url
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`; // SSR should use Vercel URL
  return `http://localhost:${process.env.PORT || 3000}`; // Dev SSR should use localhost
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            staleTime: 1000 * 60 * 5, // 5 minutes
          },
        },
      })
  );
  const [trpcClient] = useState(() =>
    trpc.createClient({
      links: [
        httpBatchLink({
          url: `${getBaseUrl()}/api/trpc`,
        }),
      ],
    })
  );

  return (
    <SessionProvider refetchInterval={60} refetchOnWindowFocus>
      <SessionReplacementWatcher />
      <trpc.Provider client={trpcClient} queryClient={queryClient}>
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      </trpc.Provider>
    </SessionProvider>
  );
}
