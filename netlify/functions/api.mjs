import { getStore } from "@netlify/blobs";
import serverless from "serverless-http";
import { createApp } from "../../application.js";
import { createHash } from "node:crypto";

export const config = { path: "/api/*" };

function blobDatabase() {
  const store = () => getStore({ name: "atlas-lms", consistency: "strong" });
  // Keep email addresses and session tokens out of object names.
  const key = (k) =>
    /^(user|session):/.test(k)
      ? createHash("sha256").update(k).digest("hex")
      : k.replaceAll(":", "/");
  const get = (k) => store().get(k, { type: "json" });
  return {
    get: (k) => get(key(k)),
    async list(prefix) {
      const { blobs } = await store().list({ prefix: key(prefix) });
      return (await Promise.all(blobs.map((b) => get(b.key)))).filter(Boolean);
    },
    add: async (k, value) =>
      (await store().setJSON(key(k), value, { onlyIfNew: true })).modified,
    remove: (k) => store().delete(key(k)),
  };
}

let backend;
async function init() {
  const db = process.env.MONGODB_URI
    ? await (await import("../../db.js")).database()
    : blobDatabase();
  return serverless(createApp(db, true));
}
export default async function handler(request, context) {
  const url = new URL(request.url);
  backend ??= init().catch((e) => {
    backend = undefined;
    throw e;
  });
  const handle = await backend;
  const result = await handle(
    {
      httpMethod: request.method,
      path: url.pathname,
      headers: Object.fromEntries(request.headers),
      body: await request.text(),
      isBase64Encoded: false,
      requestContext: { identity: { sourceIp: context.ip } },
    },
    {},
  );
  const headers = new Headers(result.headers);
  for (const [key, values] of Object.entries(result.multiValueHeaders || {})) {
    headers.delete(key);
    for (const value of values) headers.append(key, value);
  }
  headers.delete("content-length");
  return new Response(
    result.isBase64Encoded ? Buffer.from(result.body, "base64") : result.body,
    { status: result.statusCode, headers },
  );
}
