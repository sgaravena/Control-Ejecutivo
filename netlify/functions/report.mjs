import { getStore } from "@netlify/blobs";
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400"
};
const json = (body,status=200) => new Response(JSON.stringify(body), {
  status, headers: { ...cors, "Content-Type":"application/json", "Cache-Control":"no-store" }
});
export default async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status:204, headers:cors });
  if (req.method !== "GET") return json({error:"Method not allowed"},405);
  const id = new URL(req.url).searchParams.get("id") || "";
  if (!/^[A-Za-z0-9_-]{12,80}$/.test(id)) return json({error:"Invalid report id"},400);
  try {
    const store = getStore({name:"gpro-reports", consistency:"strong"});
    const data = await store.get(id,{type:"text",consistency:"strong"});
    if (!data) return json({error:"Report not found"},404);
    return json({data});
  } catch (e) {
    return json({error:"Read failed"},500);
  }
};
