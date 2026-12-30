import { contestRules } from "@/config/contest";

// Правила конкурса для окна на sapnum.com/promo: текст хранится в одном месте, в config/contest.ts.
export const dynamic = "force-static";

export function GET() {
  return Response.json(contestRules, { headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=300" } });
}
