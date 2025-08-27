import { Knex } from "knex";
import { Spreadsheet } from "knex/types/tables.js";

export default (knex: Knex) => ({
    select: async () => {
        return knex<Spreadsheet>("spreadsheets").select("*");
    },
});
