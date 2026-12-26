import { getStore } from "@netlify/blobs";
import { randomBytes } from "node:crypto";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400"
};
const json = (body, status=200) => new Response(JSON.stringify(body), {
  status, headers: { ...cors, "Content-Type":"application/json", "Cache-Control":"no-store" }
});
export default async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status:204, headers:cors });
  if (req.method !== "POST") return json({error:"Method not allowed"},405);
  try {
    const body = await req.json();
    if (typeof body.data !== "string" || body.data.length > 6_100_000) return json({error:"Invalid or oversized payload"},413);
    if (!/^[A-Za-z0-9_-]+$/.test(body.data)) return json({error:"Invalid payload encoding"},400);
    const id = randomBytes(18).toString("base64url");
    const store = getStore({name:"gpro-reports", consistency:"strong"});
    await store.set(id, body.data, {metadata:{createdAt:new Date().toISOString(), format:"gpro-aes-gcm-v1"}});
    return json({id});
  } catch (e) {
    return json({error:"Publication failed", detail:String(e?.message || e)},500);
  }
};
