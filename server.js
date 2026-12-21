import { createApp } from "./application.js";
import { database } from "./db.js";
const app = createApp(await database());
export default app;
if (import.meta.main)
  app.listen(process.env.PORT || 8000, "127.0.0.1", () =>
    console.log(
      "Atlas running at http://localhost:" + (process.env.PORT || 8000),
    ),
  );
