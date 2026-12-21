import { DatabaseSync } from "node:sqlite";
import mongoose from "mongoose";
export async function database() {
  if (process.env.MONGODB_URI) {
    await mongoose.connect(process.env.MONGODB_URI);
    const docs = mongoose.connection.collection("atlas");
    return {
      get: async (key) => (await docs.findOne({ _id: key }))?.value,
      list: async (prefix) =>
        (await docs.find({ _id: { $regex: "^" + prefix } }).toArray()).map(
          (d) => d.value,
        ),
      add: async (key, value) => {
        try {
          await docs.insertOne({ _id: key, value });
          return true;
        } catch (e) {
          if (e.code === 11000) return false;
          throw e;
        }
      },
      remove: (key) => docs.deleteOne({ _id: key }),
    };
  }
  const db = new DatabaseSync(process.env.DB_FILE || "atlas.sqlite");
  db.exec("CREATE TABLE IF NOT EXISTS docs (id TEXT PRIMARY KEY, value TEXT)");
  return {
    get: (key) =>
      JSON.parse(
        db.prepare("SELECT value FROM docs WHERE id=?").get(key)?.value ||
          "null",
      ),
    list: (prefix) =>
      db
        .prepare("SELECT value FROM docs WHERE id GLOB ?")
        .all(prefix + "*")
        .map((d) => JSON.parse(d.value)),
    add: (key, v) =>
      !!db
        .prepare("INSERT OR IGNORE INTO docs VALUES (?,?)")
        .run(key, JSON.stringify(v)).changes,
    remove: (key) => db.prepare("DELETE FROM docs WHERE id=?").run(key),
  };
}
