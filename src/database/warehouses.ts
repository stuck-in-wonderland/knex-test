import { Knex } from "knex";
import { Warehouse } from "knex/types/tables.js";

export default (knex: Knex) => ({
    insert: async (warehouses: Omit<Warehouse, "id">[]) => {
        return knex<Warehouse>("warehouses").insert(warehouses).onConflict("warehouse_name").merge().returning("*");
    },
    select: async () => {
        return knex<Warehouse>("warehouse").select("*");
    },
});
