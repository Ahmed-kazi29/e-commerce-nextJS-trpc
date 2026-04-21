import { cache } from "react";
import { appRouter } from "@/server/routers/_app";
import { createCallerFactory, createTRPCContext } from "@/server/trpc";

const createCaller = createCallerFactory(appRouter);

export const serverCaller = cache(async () => {
  const context = await createTRPCContext();
  return createCaller(context);
});
