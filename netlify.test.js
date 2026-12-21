import test from "node:test";
import assert from "node:assert/strict";
import { BlobsServer } from "@netlify/blobs/server";
import { setEnvironmentContext } from "@netlify/blobs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import handler from "./netlify/functions/api.mjs";
test("Netlify API with local Blobs server", async (t) => {
  delete process.env.MONGODB_URI;
  const directory = await mkdtemp(join(tmpdir(), "atlas-"));
  const server = new BlobsServer({ directory, token: "test" });
  const { port } = await server.start();
  t.after(async () => {
    await server.stop();
    await rm(directory, { recursive: true });
  });
  const url = "http://127.0.0.1:" + port;
  setEnvironmentContext({
    siteID: "local",
    token: "test",
    edgeURL: url,
    uncachedEdgeURL: url,
  });
  let cookie = "";
  async function call(path, body, status = 200) {
    const r = await handler(
      new Request("https://example.org/api/" + path, {
        method: body ? "POST" : "GET",
        headers: { cookie, "content-type": "application/json" },
        body: JSON.stringify(body),
      }),
      { ip: "127.0.0.1" },
    );
    assert.equal(r.status, status, path);
    if (r.headers.has("set-cookie"))
      cookie = r.headers.get("set-cookie").split(";")[0];
    return r.json();
  }
  assert.equal((await call("home")).courses.length, 3);
  const account = {
    action: "register",
    name: "Student",
    email: "student@example.org",
    password: "test-only-password",
  };
  await call("auth", account);
  await call("auth", account, 409);
  await call("enroll", { id: "course0" });
  await call("quiz", { id: "course0", index: 0, choice: 1 });
  assert.equal((await call("home")).passed.length, 1);
  await call("auth", { action: "logout" });
  assert.equal((await call("home")).user, undefined);
});
