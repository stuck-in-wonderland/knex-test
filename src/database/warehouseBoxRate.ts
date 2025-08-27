import { Knex } from "knex";
import { WarehouseBoxRate } from "knex/types/tables.js";

export default (knex: Knex) => ({
    insert: async (warehouseBoxRates: Omit<WarehouseBoxRate, "id">[]) => {
        return knex<WarehouseBoxRate>("warehouse_box_rates").insert(warehouseBoxRates).onConflict(["warehouse_id", "box_rate_id"]).merge().returning("*");
    },
    select: async () => {
        return knex<WarehouseBoxRate>("warehouse_box_rates").select("*");
    },
});
