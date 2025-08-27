import { migrate, seed } from "#postgres/knex.js";
import { getRates } from "#tasks/getRates.js";
import { updateSheets } from "#tasks/updateSheets.js";
import { CronJob } from "cron";
await migrate.latest();
await seed.run();

console.log("All migrations and seeds have been run");

const job = new CronJob("0 0 * * * *", async () => {
    await getRates();
    await updateSheets();
});
job.start();
