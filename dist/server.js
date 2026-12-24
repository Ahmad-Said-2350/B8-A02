import app from "./app.js";
import { env } from "./config/env.js";
import { initDatabase } from "./config/db.js";
const main = async () => {
    await initDatabase();
    app.listen(env.port, () => {
        console.log(`Server running on port ${env.port}`);
    });
};
main();
//# sourceMappingURL=server.js.map