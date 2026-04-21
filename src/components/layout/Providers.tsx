"use client";

import { createContext, useContext, useState, type PropsWithChildren } from "react";
import { SessionProvider } from "next-auth/react";
import { createTrpcClient, type TrpcClient } from "@/lib/trpc-client";

const TrpcClientContext = createContext<TrpcClient | null>(null);

export function Providers({ children }: PropsWithChildren) {
  const [client] = useState(createTrpcClient);

  return (
    <SessionProvider>
      <TrpcClientContext.Provider value={client}>{children}</TrpcClientContext.Provider>
    </SessionProvider>
  );
}

export function useTrpcClient() {
  const context = useContext(TrpcClientContext);
  if (!context) {
    throw new Error("useTrpcClient must be used within Providers");
  }
  return context;
}
