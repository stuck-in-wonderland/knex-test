import { dateToday } from "#utils/date.js";
import { Knex } from "knex";
import { BoxRate } from "knex/types/tables.js";

export default (knex: Knex) => ({
    insert: async (boxRate: Omit<BoxRate, "id">) => {
        const [exists] = await knex<BoxRate>("box_rates").whereBetween("created_at", [dateToday(), new Date()]).select("*");
        if (exists) {
            return knex<BoxRate>("box_rates").where({ id: exists.id }).update(boxRate).returning("*");
        } else {
            return knex<BoxRate>("box_rates").insert(boxRate).returning("*");
        }
    },
    select: async () => {
        return knex<BoxRate>("box_rates").whereBetween("created_at", [dateToday(), new Date()]).select("*");
    },
});
