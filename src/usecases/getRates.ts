import knex from "#postgres/knex.js";
import { YYYYMMDD } from "#utils/date.js";

export const getRates = async (date: Date) => {
    const [rate] = await knex("box_rates").where({ created_at: YYYYMMDD(date) });
    if (rate) {
        const warehouseBoxRates = await knex("warehouse_box_rates")
            .where({ box_rate_id: rate.id })
            .join("warehouses", "warehouse_box_rates.warehouse_id", "=", "warehouses.id")
            .select(
                "box_delivery_base",
                "box_delivery_coef_expr",
                "box_delivery_liter",
                "box_delivery_marketplace_base",
                "box_delivery_marketplace_coef_expr",
                "box_delivery_marketplace_liter",
                "box_storage_base",
                "box_storage_coef_expr",
                "box_storage_liter",
                "warehouse_name",
                "geo_name",
            );
        return {
            dt_till_max: rate.dt_till_max,
            dt_next_box: rate.dt_next_box,
            warehouses_list: warehouseBoxRates,
        };
    } else {
        return null;
    }
};
