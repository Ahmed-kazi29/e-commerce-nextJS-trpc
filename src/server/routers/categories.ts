import { promises as fs } from "node:fs";
import path from "node:path";
import { createTRPCRouter, publicProcedure } from "@/server/trpc";
import type { Category } from "@/types";

const categoriesFile = path.join(process.cwd(), "src/server/mock/categories.json");

export const categoriesRouter = createTRPCRouter({
  getAll: publicProcedure.query(async () => {
    const raw = await fs.readFile(categoriesFile, "utf8");
    return JSON.parse(raw) as Category[];
  }),
});
